"""Fetch the pinned embedding model while the image is built. The service itself stays offline."""

from huggingface_hub import snapshot_download

snapshot_download(
    repo_id="intfloat/multilingual-e5-small",
    revision="614241f622f53c4eeff9890bdc4f31cfecc418b3",
    local_dir="/model",
    allow_patterns=["*.json", "README.md", "model.safetensors", "sentencepiece.bpe.model"],
    ignore_patterns=["onnx/*", "openvino/*", ".eval_results/*"],
)
