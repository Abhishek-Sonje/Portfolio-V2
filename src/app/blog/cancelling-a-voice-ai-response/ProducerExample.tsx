// Only the tokens used in this example need highlighting.
const example = `import asyncio as aio
from asyncio import create_task

async def main():
    q = aio.Queue()
    ready = aio.Event()

    async def send():
        q.put_nowait(b"Tuesday")
        ready.set()
        await aio.Event().wait()

    task = create_task(send())
    await ready.wait()
    task.cancel()
    try:
        await task
    except aio.CancelledError:
        pass

    item = q.get_nowait()
    assert item == b"Tuesday"

aio.run(main())`;

export default function ProducerExample() {
  const tokens = example.split(
    /(b"Tuesday"|\b(?:from|import|as|async|def|await|try|except|pass|assert)\b)/g,
  );
  return (
    <figure className="my-7 overflow-hidden rounded-lg bg-[#171c1b] text-[#edf3ef]">
      <figcaption className="border-b border-white/15 px-4 py-3 font-mono text-xs text-[#b6c5bf]">
        Python · illustrative example
      </figcaption>
      <pre
        className="overflow-x-auto p-4 text-[0.82rem] max-[370px]:px-2 max-[370px]:text-xs leading-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300 sm:p-5 sm:text-sm"
        tabIndex={0}
        aria-label="Cancelling a producer with one item queued"
      >
        <code>
          {tokens.map((token, i) =>
            i % 2 === 0 ? (
              token
            ) : (
              <span
                key={i}
                className={
                  token.startsWith('b"') ? "text-[#f3cf97]" : "text-[#c3b4ff]"
                }
              >
                {token}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}
