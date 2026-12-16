# Hi, I’m Anushka

I’m a computer science student in Kanpur, India, specializing in AI and machine learning. I build Python backends and work on routing algorithms, compilers and document search. I’m looking for **software engineering internships** in backend development and applied AI.

[Portfolio](https://anushkadev.vercel.app/) · [Résumé (PDF)](https://anushkadev.vercel.app/Anushka_CV.pdf) · [LinkedIn](https://www.linkedin.com/in/anushka-s-ba1060428/) · [Email](mailto:anuushka27@gmail.com)

## Selected projects

### [CityRoute](https://github.com/anuushka-dev/CityRoute-V3) · Delivery routing

I built a FastAPI service that plans deliveries and assigns drivers on Kanpur’s road network. To check my A* implementation, I compared the distances it returned with Dijkstra’s algorithm. They agreed within a millimeter on [all 500 sampled routes](https://github.com/anuushka-dev/CityRoute-V3/blob/main/benchmarks/phase3_docker_results/phase3_astar_correctness_probe.json).

### [Praini](https://github.com/anuushka-dev/Praini) · Compiler design

I built a self-hosting compiler for x86-64 Linux. It accepts programs in Roman or Devanagari script. The [compiler tests](https://github.com/anuushka-dev/Praini/blob/phase1/tests/native_bootstrap.py) check that both versions of a sample program produce identical RISC-V machine code.

### [DocuLens](https://github.com/anuushka-dev/Doculens-V3) · PDF question answering

I combined keyword and semantic search to find relevant passages in PDFs. Before displaying a citation, DocuLens [checks the quotation against the source text](https://github.com/anuushka-dev/Doculens-V3/blob/main/tests/phase3/test_evidence_validator.py) and links it to the original page.

### [Mini-ERP CRM](https://github.com/anuushka-dev/mini-erp-crm) · Inventory and sales

I built a React and TypeScript app for tracking customers, orders and stock. The backend [confirms a delivery in one PostgreSQL transaction](https://github.com/anuushka-dev/mini-erp-crm/blob/main/backend/src/modules/challans/challan.service.ts). If any item is short, the entire order stays in draft and stock levels remain unchanged.

## More work

- [SentinelFusion](https://github.com/anuushka-dev/SentinelFusion) brings network and camera events into a local monitoring dashboard with a replay mode.
- [Sign Language Translator](https://github.com/anuushka-dev/Sign-Language-Translator) combines hand images and landmarks to recognize individual ASL signs and read them aloud.
- [Deepfake Image Detection](https://github.com/anuushka-dev/Deepfake-Image-Detection) explores why high scores on a test set can fail to predict performance on unfamiliar images.
