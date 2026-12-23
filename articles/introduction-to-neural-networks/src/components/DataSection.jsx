import { useEffect, useMemo, useRef, useState } from "react";
import { HeatmapCanvas } from "./HeatmapCanvas.jsx";
import { Reveal } from "./Reveal.jsx";

const SIDE = 7;
const FULL = 28;
const BLOCK = FULL / SIDE; // each small pixel is the average of a 4×4 block

/** The 49 inputs of one image as a single row, read left to right. */
function Strip({ image }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const id = ctx.createImageData(image.length, 1);
    for (let i = 0; i < image.length; i++) {
      const v = Math.round(244 - image[i] * 218);
      id.data.set([v, v - 1, v - 6, 255], i * 4);
    }
    ctx.putImageData(id, 0, 0);
  }, [image]);
  return <canvas ref={ref} width={image.length} height={1} aria-label="The same image unrolled into 49 numbers" />;
}

/**
 * One labelled picture in the figure: a grid of cols × rows pixels.
 * `mark` outlines the area { col, row, size } that matches the hovered pixel.
 */
function Stage({ label, caption, cols, rows, mark, onHover, className = "", children }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const col = Math.floor(((e.clientX - r.left) / r.width) * cols);
    const row = Math.floor(((e.clientY - r.top) / r.height) * rows);
    if (col >= 0 && col < cols && row >= 0 && row < rows) onHover(row, col);
  };
  const pct = (n, of) => `${(n / of) * 100}%`;
  return (
    <div className={`stage-col ${className}`.trim()}>
      <p className="stage-label">{label}</p>
      <div className="stage-pic" onMouseMove={onMove} onMouseLeave={() => onHover(null)}>
        {children}
        {mark && (
          <span
            className="stage-mark"
            style={{
              left: pct(mark.col, cols),
              top: pct(mark.row, rows),
              width: pct(mark.size, cols),
              height: pct(mark.size, rows),
            }}
          />
        )}
      </div>
      <p className="stage-cap mono">{caption}</p>
    </div>
  );
}

function DataFigure({ data }) {
  // one example of each digit
  const choices = useMemo(() => {
    const out = [];
    for (let d = 0; d < 10; d++) {
      for (let s = data.testStart + 40; s < data.n; s++) {
        if (data.labels[s] === d) { out.push(s); break; }
      }
    }
    return out;
  }, [data]);
  const [idx, setIdx] = useState(choices[3]);
  // The hovered spot: a row and column of the 7×7 image, plus the exact 28×28 pixel if that is what is hovered.
  const [hover, setHover] = useState(null);
  const original = useMemo(() => data.original(idx), [data, idx]);
  const image = useMemo(() => data.image(idx), [data, idx]);
  const thumbImages = useMemo(() => choices.map((s) => data.image(s)), [data, choices]);

  const hoverOriginal = (row, col) =>
    setHover(row === null ? null : { row: Math.floor(row / BLOCK), col: Math.floor(col / BLOCK), pixel: { row, col } });
  const hoverSmall = (row, col) => setHover(row === null ? null : { row, col });
  const hoverStrip = (row, i) => setHover(row === null ? null : { row: Math.floor(i / SIDE), col: i % SIDE });

  let originalCap = "784 pixels, hover to read one";
  let smallCap = "49 pixels, hover to read one";
  let stripCap = "x₁, x₂, …, x₄₉";
  if (hover) {
    const { row, col, pixel } = hover;
    const i = row * SIDE + col;
    const value = image[i].toFixed(2);
    originalCap = pixel
      ? `row ${pixel.row + 1}, col ${pixel.col + 1} = ${original[pixel.row * FULL + pixel.col].toFixed(2)}`
      : `rows ${row * BLOCK + 1}–${(row + 1) * BLOCK}, cols ${col * BLOCK + 1}–${(col + 1) * BLOCK}`;
    smallCap = `row ${row + 1}, col ${col + 1} = ${value}`;
    stripCap = `x${i + 1} = ${value}`;
  }

  return (
    <Reveal as="figure" className="figure wide" id="fig-data">
      <div className="data-fig">
        <Stage
          label="Original image, 28 × 28"
          caption={originalCap}
          cols={FULL}
          rows={FULL}
          mark={hover && { col: hover.col * BLOCK, row: hover.row * BLOCK, size: BLOCK }}
          onHover={hoverOriginal}
        >
          <HeatmapCanvas values={original} side={FULL} mode="ink" aria-label="Selected digit, 28 by 28 pixels" />
        </Stage>
        <div className="data-arrow" aria-hidden="true">→</div>
        <Stage
          label="Downscaled, 7 × 7"
          caption={smallCap}
          cols={SIDE}
          rows={SIDE}
          mark={hover && { col: hover.col, row: hover.row, size: 1 }}
          onHover={hoverSmall}
        >
          <HeatmapCanvas values={image} side={SIDE} mode="ink" aria-label="Selected digit, 7 by 7 pixels" />
        </Stage>
        <div className="data-arrow" aria-hidden="true">→</div>
        <Stage
          className="unrolled"
          label="Unrolled, 49 inputs"
          caption={stripCap}
          cols={SIDE * SIDE}
          rows={1}
          mark={hover && { col: hover.row * SIDE + hover.col, row: 0, size: 1 }}
          onHover={hoverStrip}
        >
          <Strip image={image} />
        </Stage>
      </div>
      <div className="thumbs data-thumbs">
        {choices.map((s, n) => (
          <button key={s} className={`thumb ${s === idx ? "on" : ""}`} aria-label={`Show a handwritten ${data.labels[s]}`} onClick={() => setIdx(s)}>
            <HeatmapCanvas values={thumbImages[n]} side={SIDE} mode="ink" />
          </button>
        ))}
      </div>
    </Reveal>
  );
}

export function Intro() {
  return (
    <section className="chapter" id="intro">
      <Reveal className="prose">
        <h1>
          Introduction to <em>neural networks</em>
        </h1>
        <p>
          This article is an in-depth introduction to neural networks. I will cover what a neuron is, gradients,
          backpropagation and other complex topics, slowly and in a way that is easy to understand. There is also a
          step-by-step visual of a real network training, which follows each neuron as it takes its turn.
        </p>
        <p>
          I will talk about the data in more depth in the next section. For now, just know that it is 70,000 handwritten
          digits. Recognizing a handwritten digit seems simple to us: if 10 people each write a 3, more likely than not
          we will identify all 10 correctly. But how can we make a machine understand this?
        </p>
        <p>
          It is more complicated than writing specific rules for what a 3 looks like. Everyone's handwriting is
          different, and nobody can draw the exact same digit twice, pixel for pixel. So if we can't write the rules
          ourselves, then how? <b>We make the machine create the rules.</b> It learns what makes up a 3 by looking at
          thousands of handwritten digits.
        </p>
        <p>
          This sounds difficult, but the code is quite short. The challenging part is understanding what is
          actually happening in it. Do not feel discouraged if that takes you many hours or even days. I have tried to
          make it as easy to understand as possible.
        </p>
      </Reveal>
    </section>
  );
}

export function DataSection({ data }) {
  return (
    <section className="chapter" id="data">
      <Reveal className="prose">
        <p className="chapter-num">I.</p>
        <h2>The data: seventy thousand handwritten digits</h2>
        <p>
          <span className="dropcap">F</span>irst lets take a look at the data. The data originates from MNIST and holds 70,000 
          images of handwritten nubers from 1-9.
        </p>
        <p>
          The real MNIST images are <b>28×28 pixels</b>, 784 numbers each. It is very difficult to visualize a network with that many connections
          , therefore I decided to use a <b>shrunk-down version</b> of the dataset: each image is averaged down to <b>7×7</b>, 49
          numbers, and rescaled so its darkest block is full ink. The digits get blurrier, but they keep enough of their
          shape for a small network to tell them apart, and every wire stays visible.
        </p>
        <p>
          To a neural network an image is not a picture at all. It is a list of numbers, one per pixel. Unroll the 7 rows end to end and you get a single vector of{" "}
          <b>49 numbers</b>. That vector is all the network ever sees. Below is a visual of the downscaled data.
        </p>
      </Reveal>
      {data && <DataFigure data={data} />}
    </section>
  );
}
