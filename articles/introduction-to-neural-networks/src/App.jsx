import { useEffect, useMemo, useState } from "react";
import { loadMNIST } from "./lib/data.js";
import { DEFAULT_INIT } from "./lib/nn.js";
import { useSmoothScroll } from "./hooks/useSmoothScroll.js";
import { Nav } from "./components/Nav.jsx";
import { DataSection, Intro } from "./components/DataSection.jsx";
import { NetworkSection } from "./components/NetworkSection.jsx";
import { Anatomy } from "./components/Anatomy.jsx";
import { Reveal } from "./components/Reveal.jsx";
import { Lesson } from "./components/lesson/Lesson.jsx";
import { Lab } from "./components/lab/Lab.jsx";

function firstOf(data, digit) {
  for (let s = data.testStart; s < data.n; s++) if (data.labels[s] === digit) return s;
  return data.testStart;
}

export function App() {
  useSmoothScroll();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMNIST().then(setData, (err) => setError(err.message));
  }, []);

  const miniCfg = useMemo(
    () => data && {
      sizes: [49, 6, 10],
      init: { ...DEFAULT_INIT },
      lr: 0.2,
      detail: { hidden: "neuron", output: "neuron" },
      sampleIdx: firstOf(data, 3),
    },
    [data],
  );
  return (
    <>
      <Nav />
      <main id="top">
        <Intro />

        {!data && (
          <div className={`loading ${error ? "error" : ""}`}>
            {error ? (
              <>Couldn't load the MNIST sample ({error}). Check that public/data/mnist-subset.bin exists.</>
            ) : (
              <>
                <span className="spinner" aria-hidden="true" /> Loading 6,000 MNIST digits…
              </>
            )}
          </div>
        )}

        <DataSection data={data} />
        <NetworkSection />
        <Anatomy />

        <section className="chapter" id="small">
          <Reveal className="prose">
            <p className="chapter-num">IV.</p>
            <h2>A visual of the network</h2>
            <p>
              This visual goes step by step through a full forward pass and backpropagation. Each step has a description of what is happening. You can press play and let it automatically 
              run through each step on its own or what i recommend is to go one slide at a time at your own pace, while reading the notes to the right to understand exactly what is happening at each step.
            </p>
            <p className="instructions">
              <b>How to use it.</b> Press <kbd>play</kbd> (or <kbd>space</kbd>) and the walkthrough moves through one
              complete training step, pausing several seconds on each step. Use <kbd>←</kbd> <kbd>→</kbd> to step by
              hand, or click the timeline. <b>Click any neuron to follow it.</b> Its part of the story expands into a
              detailed, multi-step account, and the inspector lets you edit its weights directly.
            </p>
          </Reveal>
          <Reveal className="figure full-bleed">{data && <Lesson data={data} {...miniCfg} />}</Reveal>
          <Reveal as="p" className="fig-note">
            <b>Figure 2.</b> One step of stochastic gradient descent on the network. Try setting the weights to{" "}
            <em>All zeros</em> and watch the six hidden neurons compute identical values and receive no error at all.
          </Reveal>
        </section>

        <section className="chapter" id="lab">
          <Reveal className="prose">
            <p className="chapter-num">V.</p>
            <h2>The initialization lab</h2>
            <p>
              Before a network has seen a single example its weights must be set to <em>something</em>, and that choice
              matters far more than it seems to. Three things can go wrong:
            </p>
            <ul className="fancy">
              <li>
                <b>Symmetry.</b> If every weight starts equal, every hidden neuron computes the same value and receives
                the same gradient. They stay twins forever, and a layer of six neurons behaves like one.
              </li>
              <li>
                <b>Vanishing signals.</b> If weights are tiny, activations hover near their resting value and gradients
                shrink as they travel backwards. Learning stalls before it starts.
              </li>
              <li>
                <b>Exploding or dead units.</b> If weights are large, pre-activations are huge. ReLU outputs blow up and
                the first updates overshoot, which can push neurons permanently negative so they go <em>dead</em> and
                never learn again. (Sigmoid and tanh neurons instead pin to their flat extremes, where the gradient
                vanishes.)
              </li>
            </ul>
            <p>
              Schemes like <em>Xavier</em> and <em>He</em> pick the spread of the random weights from the number of
              inputs each neuron has, so signals keep a sensible size as they pass through. Run the comparison to see
              each failure play out, and the fixes work.
            </p>
          </Reveal>
          <Reveal className="figure wide">{data && <Lab data={data} />}</Reveal>
        </section>
      </main>

      <footer className="footer">
        <span>
          Introduction to <em>neural networks</em>
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
