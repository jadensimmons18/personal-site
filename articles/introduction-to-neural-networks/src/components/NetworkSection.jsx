import { useState } from "react";
import { Reveal } from "./Reveal.jsx";

const START = {
  inputs: [0.9, 0.2, 0.8],
  weights: [1, -1, 0.5],
  bias: -0.5,
};

const signed = (v) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(2)}`;

function Slider({ label, value, min, max, onChange }) {
  return (
    <label className="neuron-slider">
      <span>
        {label} <b className="mono">{value.toFixed(1).replace("-", "−")}</b>
      </span>
      <input type="range" min={min} max={max} step={0.1} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

/** One neuron with three inputs, small enough to work out by hand. */
function NeuronFigure() {
  const [inputs, setInputs] = useState(START.inputs);
  const [weights, setWeights] = useState(START.weights);
  const [bias, setBias] = useState(START.bias);

  const replace = (list, i, v) => list.map((old, k) => (k === i ? v : old));
  const products = inputs.map((x, i) => x * weights[i]);
  // Rounded so that adding tenths can't leave a stray 0.0000001 behind.
  const total = Math.round((products.reduce((a, b) => a + b, 0) + bias) * 100) / 100;
  const output = Math.max(0, total);

  return (
    <Reveal as="figure" className="figure neuron-fig">
      <div className="neuron-card">
        {inputs.map((x, i) => (
          <div className="neuron-row" key={i}>
            <Slider label={`Pixel ${i + 1}`} value={x} min={0} max={1} onChange={(v) => setInputs(replace(inputs, i, v))} />
            <span className="neuron-op" aria-hidden="true">×</span>
            <Slider label="Weight" value={weights[i]} min={-2} max={2} onChange={(v) => setWeights(replace(weights, i, v))} />
            <span className={`neuron-num mono ${products[i] < 0 ? "neg" : "pos"}`}>{signed(products[i])}</span>
          </div>
        ))}
        <div className="neuron-row">
          <span className="neuron-note">Added no matter what the pixels are</span>
          <span />
          <Slider label="Bias" value={bias} min={-2} max={2} onChange={setBias} />
          <span className={`neuron-num mono ${bias < 0 ? "neg" : "pos"}`}>{signed(bias)}</span>
        </div>
        <p className="neuron-result" aria-live="polite">
          <span>
            Total <b className="mono">{signed(total)}</b>
          </span>
          <span>
            Output <b className="mono">{output.toFixed(2)}</b>
          </span>
          <span className="muted">{output > 0 ? "The neuron is active." : "Not above zero, so the neuron stays quiet."}</span>
        </p>
      </div>
    </Reveal>
  );
}

export function NetworkSection() {
  return (
    <section className="chapter" id="what">
      <Reveal className="prose">
        <p className="chapter-num">II.</p>
        <h2>What is a neural network?</h2>
        <p>
          A neural network is a program that learns from examples. We never tell it what a 3 looks like. Instead we show
          it an image, let it guess, and tell it the right answer. It then adjusts itself so that its next guess is a
          little better.
        </p>
        <p>
          It is built from small units called <b>neurons</b>, arranged in layers. In our network the 49 pixel values go
          in at one end. They feed a middle layer of 6 neurons, called the <em>hidden layer</em>. Those 6 feed a final
          layer of 10 neurons, one for each digit from 0 to 9. Whichever of those 10 ends up with the highest value is
          the network's guess.
        </p>

        <h3>What does a neuron do?</h3>
        <p>
          A single neuron only does simple arithmetic. It multiplies each of its inputs by a number called a{" "}
          <b>weight</b>, then adds up the results. You can think of a weight as how much the neuron cares about that
          pixel:
        </p>
        <ul className="fancy">
          <li>
            A <b>positive</b> weight means ink here makes the neuron more active.
          </li>
          <li>
            A <b>negative</b> weight means ink here makes it less active.
          </li>
          <li>
            A weight <b>near zero</b> means the neuron mostly ignores this pixel.
          </li>
        </ul>
        <p>
          The neuron then adds one more number, its <b>bias</b>, which makes it easier or harder to activate. Finally, if
          the total is negative, a hidden neuron outputs 0 instead. That last rule is called <em>ReLU</em>.
        </p>
        <p>
          Here is a neuron with only three pixels. Try to make it go quiet by changing just one weight.
        </p>
      </Reveal>

      <NeuronFigure />

      <Reveal className="prose neuron-after">
        <h3>How does it learn?</h3>
        <p>
          Everything the network knows is stored in its weights and biases. They start out mostly random, so its first
          guesses are no better than chance. Training repeats the same four steps:
        </p>
        <ol>
          <li>
            <b>Guess.</b> An image goes in, every neuron does its arithmetic, and a guess comes out.
          </li>
          <li>
            <b>Check.</b> We compare the guess with the right answer and get one number, the <em>loss</em>, that says how
            wrong it was.
          </li>
          <li>
            <b>Find the cause.</b> For every weight we ask: if I increased this a tiny bit, would the loss go up or down,
            and by how much? The answer is that weight's <em>gradient</em>. <em>Backpropagation</em> is a fast way to
            work out all the gradients at once, starting at the output and moving backwards.
          </li>
          <li>
            <b>Adjust.</b> Every weight moves a small step in the direction that lowers the loss.
          </li>
        </ol>
        <p>
          One round of this barely changes anything. After thousands of images, those small steps add up to a network
          that can recognize digits it has never seen before. The next section goes through the same steps again, this
          time with the math.
        </p>
        <p>
          If you would rather see this explained in a video, I recommend 3Blue1Brown's{" "}
          <a href="https://www.youtube.com/watch?v=aircAruvnKk" target="_blank" rel="noreferrer">
            But what is a neural network?
          </a>{" "}
          It uses the same MNIST dataset that we are discussing in this article.
        </p>
      </Reveal>
    </section>
  );
}
