export const profile = {
  github: 'https://github.com/anuushka-dev',
  linkedin: 'https://www.linkedin.com/in/anushka-s-ba1060428/',
  email: 'anuushka27@gmail.com',
  resume: '/Anushka_CV.pdf',
}

export const projects = [
  {
    title: 'CityRoute',
    repo: 'CityRoute-V3',
    route: '/route-optimizer',
    area: 'Routing & dispatch',
    description: 'Plan a delivery route on Kanpur’s streets and assign it to a driver. In a benchmark of 500 routes, my A* implementation matched Dijkstra’s distances within a millimeter.',
    tools: 'Python · FastAPI · NetworkX · Redis',
    evidence: ['Benchmark', 'main/benchmarks/phase3_docker_results/phase3_astar_correctness_probe.json'],
  },
  {
    title: 'Praini',
    repo: 'Praini',
    area: 'Compiler design',
    description: 'Write a program in Roman or Devanagari script. I built a compiler that can rebuild itself on Linux and tested that both versions of a sample program produce the same RISC-V machine code.',
    tools: 'x86-64 · RISC-V · Python · JavaScript',
    evidence: ['Compiler tests', 'phase1/tests/native_bootstrap.py'],
  },
  {
    title: 'DocuLens',
    repo: 'Doculens-V3',
    area: 'Document search',
    description: 'Ask a question about a PDF and read the passage behind the answer. I combined keyword and semantic search, then added a check that rejects quotations missing from the source.',
    tools: 'Python · FastAPI · FAISS · BM25',
    evidence: ['Citation tests', 'main/tests/phase3/test_evidence_validator.py'],
  },
  {
    title: 'Mini-ERP CRM',
    repo: 'mini-erp-crm',
    route: '/mini-erp-crm',
    area: 'Sales & inventory',
    description: 'Confirm a delivery and update inventory together. I used row locks and a database transaction to prevent two orders from selling the same stock.',
    tools: 'TypeScript · React · Express · PostgreSQL',
    evidence: ['Transaction code', 'main/backend/src/modules/challans/challan.service.ts'],
  },
]

export const experiments = [
  {
    title: 'SentinelFusion',
    repo: 'SentinelFusion',
    description: 'A local dashboard for reviewing network and camera events, with a replay mode for testing.',
  },
  {
    title: 'Sign Language Translator',
    repo: 'Sign-Language-Translator',
    route: '/sign-language',
    description: 'A PyTorch model combines hand images and landmarks to recognize individual ASL signs.',
  },
  {
    title: 'Deepfake Image Detection',
    repo: 'Deepfake-Image-Detection',
    route: '/deepfake',
    description: 'A study of how a face classifier with high test scores struggled with unfamiliar images.',
  },
  {
    title: 'Network Intrusion Detection',
    repo: 'Cyber-Risk-Detection-Physical-Awareness-System',
    route: '/network-intrusion-detection',
    description: 'An earlier monitoring prototype that combines network classification with presence signals.',
  },
]
