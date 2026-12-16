import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Github, X } from 'lucide-react'
import { profile } from '../projects'

const source = `${profile.github}/Deepfake-Image-Detection`

function Figure({ src, label }) {
  const dialog = useRef(null)
  return (
    <figure>
      <button type="button" aria-label={`Enlarge ${label}`} className="block w-full cursor-zoom-in"
        onClick={() => dialog.current.showModal()}>
        <img src={src} alt={label} className="max-h-72 w-full rounded-lg object-contain" loading="lazy" />
      </button>
      <figcaption className="mt-3 text-center text-sm text-slate-300">{label}</figcaption>
      <dialog ref={dialog} aria-label={label}
        className="m-auto max-w-[95vw] rounded-lg bg-slate-900 p-4 text-white backdrop:bg-black/80"
        onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <button className="mb-3 ml-auto flex cursor-pointer gap-2" onClick={() => dialog.current.close()}>
          Close <X />
        </button>
        <img src={src} alt={label} className="max-h-[75vh] max-w-full object-contain" loading="lazy" />
      </dialog>
    </figure>
  )
}

export default function DeepfakeProjectPage() {
  return (
    <article className="mx-auto max-w-5xl px-6 pb-24 text-lg leading-relaxed text-slate-300">
      <nav aria-label="Project" className="flex items-center justify-between gap-3 border-b border-slate-700 py-6 text-sm font-semibold">
        <Link to="/#projects" className="inline-flex items-center gap-2"><ArrowLeft size={18} /> Portfolio</Link>
        <a className="inline-flex items-center gap-2 text-teal-200" href={source}><Github size={18} /> View code</a>
      </nav>
      <header className="my-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-200">Computer vision</p>
        <h1 className="my-6 text-6xl font-bold tracking-tight text-white">Deepfake Image Detection</h1>
        <p className="max-w-3xl text-xl">My classifier scored highly on its test set and struggled with unfamiliar images.
          I investigated what the model could have learned from the dataset itself.</p>
      </header>
      <div className="space-y-14 [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:text-white">
        <section id="overview">
          <h2>What I built</h2>
          <p>I trained a hybrid convolutional network with a ResNet50 backbone to classify real and synthetic
            face images. The Streamlit interface accepts a single image. The model does not analyze video or audio.</p>
        </section>
        <section id="dataset">
          <h2>Dataset</h2>
          <p>The dataset contained about 141,000 real and synthetic faces. I resized the images to 128 × 128 pixels
            and kept separate training, validation and test sets.</p>
          <div className="mt-6 grid grid-cols-2 gap-5">
            <Figure src="/REAL.avif" label="Real face example" />
            <Figure src="/FAKE.jpg" label="Synthetic face example" />
          </div>
        </section>
        <section id="pipeline">
          <h2>From images to predictions</h2>
          <p id="tech" className="mb-6">I used TensorFlow and Keras for preprocessing, training and fine-tuning,
            with CUDA acceleration under WSL2. The <a className="text-teal-200 underline" href={`${source}/blob/main/train.py`}>training script</a> records
            accuracy and loss over successive epochs.</p>
          <Figure src="/DPK DATA-PIPELINE.png" label="Data preparation and training pipeline" />
        </section>
        <section id="training">
          <h2>Training curves</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Figure src="/images/initial_epoch_15.png" label="Initial training at epoch 15" />
            <Figure src="/images/finetune_epoch_5.png" label="Fine-tuning at epoch 5" />
          </div>
        </section>
        <section id="evaluation">
          <h2>Where the model fell short</h2>
          <p className="mb-6">The evaluation curves show strong separation within the dataset.
            When I tried unfamiliar images, the model made mistakes that these plots did not predict.
            Differences in compression or image sources could explain some of the gap.</p>
          <div className="grid gap-6 md:grid-cols-3">
            <Figure src="/images/conf_matrix.png" label="Confusion matrix" />
            <Figure src="/images/roc_curve.png" label="ROC curve" />
            <Figure src="/images/pr_curve.png" label="Precision–recall curve" />
          </div>
        </section>
        <section id="future">
          <h2>What I would test next</h2>
          <p id="summary">I would hold out entire image sources, check for near-duplicates across splits and
            measure how accuracy changes after recompression. These checks would help separate dataset
            artifacts from features that generalize to new images.</p>
        </section>
        <section id="research" className="flex flex-wrap gap-7 border-t border-slate-700 pt-8 text-base text-teal-200">
          <a className="inline-flex items-center gap-2" href={`mailto:${profile.email}?subject=Deepfake%20Image%20Detection%20report`}>
            Request the project report <ArrowUpRight size={17} />
          </a>
          <a href={profile.resume} className="inline-flex items-center gap-2">Résumé (PDF) <ArrowUpRight size={17} /></a>
        </section>
      </div>
    </article>
  )
}
