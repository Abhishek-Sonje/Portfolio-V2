import { articleMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { BolnaRace, LiveKitQueue } from "./Diagrams";
import ProducerExample from "./ProducerExample";
import ArticlePage from "@/components/articles/ArticlePage";
import { BENCHMARKING, VOICE_AI } from "@/lib/data";

export const metadata = articleMetadata(VOICE_AI);

const bolna =
  "https://github.com/bolna-ai/bolna/blob/7378438b6d82353883565b56942066b409d6ee42";
const bolnaPatch =
  "https://github.com/Abhishek-Sonje/bolna/blob/29ce306150b081906ac16f7db9b2c3d650976bec";
const livekit =
  "https://github.com/livekit/agents/blob/a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61/livekit-agents/livekit/agents";
const livekitPatch =
  "https://github.com/Abhishek-Sonje/agents/blob/6e7e34c90be292db2f34d5c284e82e423fb0e9e6";

export default function VoiceCancellation() {
  return (
    <ArticlePage article={VOICE_AI}>
      <p>
        Suppose you’re on the phone trying to book an appointment. The agent
        starts listing available times for Tuesday. Halfway through, you
        interrupt to say you meant Thursday.
      </p>
      <p>
        You expect it to stop talking, listen, and come back with Thursday’s
        slots. What would you check in a test to make sure it did?
      </p>
      <p>
        In a local test with simulated audio, I saw the command to clear
        playback. Bolna’s records for the next audio checkpoint showed the new
        reply’s sequence number. When I decoded the packet, the bytes belonged
        to the previous reply.
      </p>

      <h2>What’s still running?</h2>
      <p>
        A language model can stream the first few words of a reply to a
        text-to-speech service while it’s still generating the rest. The service
        returns audio in chunks. An output loop reads those chunks from a buffer
        and forwards them to a phone service, which can have its own playback
        buffer.
      </p>
      <p>
        At the instant you interrupt, the phone might be playing one sentence,
        another might be waiting in a queue, and a task might be waiting for a
        socket to send the next piece of text.
      </p>
      <p>
        In Python,{" "}
        <a href="https://docs.python.org/3/library/asyncio-task.html#task-cancellation">
          <code>Task.cancel()</code>
        </a>{" "}
        requests cancellation. It’s cooperative. A suspended coroutine can
        receive <code>CancelledError</code> at an <code>await</code> and run its
        cleanup. You can await the task to find out when it finishes. That tells
        you very little about a separate task it scheduled or data it already
        handed off.
      </p>
      <p>
        Here’s a small example. The producer waits after its first write so we
        can cancel it at a known point.
      </p>
      <ProducerExample />
      <p>
        The bytes are just a marker. The assertion passes because the queue
        still owns a reference to them. Even if I empty that queue, I have two
        more questions. Can someone write to it again? How much audio has
        already made it to the player?
      </p>

      <h2 id="bolna">Bolna and the first packet after a clear</h2>
      <p>
        The surprising part of the Bolna case is that the old audio didn’t even
        exist when Bolna sent the clear command.
      </p>
      <p>
        Bolna’s Cartesia integration uses a context ID to group text that
        belongs to the same stretch of speech. I’ll call the first context A.
        Bolna{" "}
        <a href={`${bolna}/bolna/synthesizer/stream_synthesizer.py#L175-L205`}>
          schedules a sender
        </a>{" "}
        for the text. The{" "}
        <a
          href={`${bolna}/bolna/synthesizer/cartesia_synthesizer.py#L176-L215`}
        >
          sender checks the sequence number
        </a>{" "}
        and waits for the WebSocket to connect.
      </p>
      <p>
        I kept the socket from connecting, then triggered an interruption. The{" "}
        <a href={`${bolna}/bolna/agent_manager/task_manager.py#L3663-L3753`}>
          cleanup path
        </a>{" "}
        sends <code>clearAudio</code>, marks A as ignored, invalidates the old
        sequence and restarts the output loop. The sender inside the synthesizer
        can still be waiting. There’s no connected socket on which to send
        Cartesia a cancellation yet.
      </p>
      <p>
        I started the next reply, which opened context B, and let the socket
        connect. The old sender built its payload using{" "}
        <code>self.context_id</code>. By then that field contained B. It sent
        A’s words with B’s ID.
      </p>
      <BolnaRace />
      <p>
        That explains why the{" "}
        <a
          href={`${bolna}/bolna/synthesizer/cartesia_synthesizer.py#L242-L268`}
        >
          receiver’s ignore list
        </a>{" "}
        was no help. My fake service generated audio for the old text and
        returned it labelled B. The streaming loop paired it with the new
        reply’s metadata. Checking the sequence at the output couldn’t catch
        that.
      </p>
      <p>
        In <a href="https://github.com/bolna-ai/bolna/pull/1451">Bolna #1451</a>
        , I changed{" "}
        <a
          href={`${bolnaPatch}/bolna/synthesizer/cartesia_synthesizer.py#L176-L220`}
        >
          when the sender captures the ID
        </a>
        . A regular Python function takes a snapshot as it builds the coroutine.
        Putting the same assignment at the top of an <code>async def</code>{" "}
        would leave a gap. The next push could change the ID before the
        coroutine runs its first line.
      </p>
      <p>
        After the socket wait, the sender drops work for an ignored context. It
        uses the captured ID for both the text and the empty message that ends a
        stream. It checks again before that final message because an
        interruption can also happen during the text send. A write already on
        the wire can’t be recalled. In the original code, a sender blocked
        mid-write could resume and send the closing message under B’s ID.
      </p>
      <p>
        Why keep an ignore list when you could just compare with the latest ID?
        Two valid fixed messages can be queued together. They have separate
        contexts and can even share sequence number <code>-1</code>. Both need
        to get through. The{" "}
        <a href={`${bolnaPatch}/tests/test_cartesia_context.py#L103-L169`}>
          regression tests
        </a>{" "}
        cover that case too.
      </p>
      <p>
        I used different synthetic audio bytes for each reply and decoded the
        first outgoing Plivo media payload. Across 20 partial and 20 final
        chunks with the same forced interruption, the wrong reply came first in{" "}
        <strong>40 of 40 runs</strong> before the change and
        <strong> 0 of 40</strong> afterward. All 60 control runs passed on both
        versions. They covered a connected socket, an interruption before the
        sender ran, and a delayed connection with no interruption.
      </p>
      <p>
        A separate test exercised TaskManager cleanup and checked the first{" "}
        <code>playAudio</code> after <code>clearAudio</code>. Wrong frames went
        from 20 out of 20 to zero. These were local tests with simulated
        connections. They tell me what the adapter sent. Measuring what a caller
        heard would require observing playback at the other end.
      </p>

      <h2 id="livekit">LiveKit and the queue with no reader</h2>
      <p>
        In LiveKit Agents I followed the input path. Here the frames represent
        the caller’s speech. I used a simulated microphone to see how long the
        recognizer would hold on to them.
      </p>
      <p>
        An active session{" "}
        <a href={`${livekit}/voice/audio_recognition.py#L858-L882`}>
          forwards incoming frames
        </a>{" "}
        to several places, including a speech-to-text (STT) input channel. A
        task called the{" "}
        <a href={`${livekit}/voice/audio_recognition.py#L211-L312`}>STT pump</a>{" "}
        runs a node that reads this channel and produces recognition events.
      </p>
      <p>
        A custom node can return <code>None</code>. The pump then finishes and
        its completion callback closes the event channel. The audio channel
        stays open. As long as the pipeline remains attached, incoming frames
        keep joining an unbounded queue whose only reader has gone away.
      </p>
      <p>
        I queued one numbered frame before letting a fake STT node return. Once
        the event channel closed, I sent three batches of 100 more frames
        through the session. The queue grew to 101, then 201, then
        <strong> 301 frames</strong>. With the proposed change it held
        <strong> zero</strong> at every checkpoint.
      </p>
      <p>
        I also tried cancelling the pump directly while leaving the pipeline
        attached. I got the same counts when I cancelled it and when the node
        raised <code>ValueError</code>. In all three cases the pump was done.
        Who closes the input when the reader exits?
      </p>
      <LiveKitQueue />
      <p>
        In{" "}
        <a href="https://github.com/livekit/agents/pull/9569">
          LiveKit Agents #9569
        </a>
        , my{" "}
        <a
          href={`${livekitPatch}/livekit-agents/livekit/agents/voice/audio_recognition.py#L228-L253`}
        >
          completion callback
        </a>{" "}
        closes the audio channel and drains unread frames and flush markers
        before closing events. Both steps matter. LiveKit’s{" "}
        <a href={`${livekit}/utils/aio/channel.py#L91-L153`}>
          channel implementation
        </a>{" "}
        lets a reader retrieve buffered items after close. Draining alone would
        leave the next write free to refill it.
      </p>
      <p>
        New frames and flush requests skip the closed channel. The{" "}
        <a href={`${livekitPatch}/tests/test_agent_session.py#L2032-L2056`}>
          regression test
        </a>{" "}
        also checks that voice activity detection keeps receiving audio. A
        recoverable connection error is different. The same pump retries, so it
        still needs the buffered frames.
      </p>
      <p>
        To isolate the queue, I disabled voice activity and interruption
        detection in this probe. I checked weak references to the first 300
        frames while the session was still active. After garbage collection, all
        300 were still alive on the original code. With the patch, none were. I
        left the newest frame out because the forwarding loop can hold onto it
        while waiting for more input. This experiment measured retention. It
        says nothing about audible playback.
      </p>

      <h2>How I’d test cancellation elsewhere</h2>
      <p>
        I’d start by picking a point where the task gives up control. In the
        blocked-send test I used two events. One signalled that the write had
        started. The other let it finish. That gave me a place to interrupt
        without guessing how long a network request might take.
      </p>
      <p>
        Then I’d check what crosses the boundary after cleanup. For a writer,
        I’d tag the contents as well as the request, so I can catch a valid
        label on the wrong payload. For a reader, I’d queue something before it
        exits and send something else afterward. Either half of that test can
        pass while the other fails.
      </p>
      <p>
        Finally, I’d run a case where the work should survive. In LiveKit, both
        the healthy stream and the one that reconnected consumed all 301 frames
        in order. An empty queue on its own could just as easily mean I’d
        dropped every frame.
      </p>
      <p>
        I’d ask one more question in review. Once this task finishes, who can
        still write, and who will read what’s left?
      </p>
      <aside className="mt-12 border-t pt-6 text-sm leading-6 text-muted-foreground">
        Both pull requests were open as of 28 December 2026. The comparisons
        here use the submitted patches.
        <div className="mt-4">
          More writing ·{" "}
          <a href={BENCHMARKING.href}>
            {BENCHMARKING.title} on Medium{" "}
            <ArrowUpRight aria-hidden="true" className="inline size-3.5" />
          </a>
        </div>
      </aside>
    </ArticlePage>
  );
}
