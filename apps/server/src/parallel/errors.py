class Problem(Exception):
    """An expected refusal. The interface owns the French wording of each code."""

    def __init__(self, code: str, status: int = 400, detail: object = None) -> None:
        super().__init__(f"{code}: {detail}" if detail else code)
        self.code = code
        self.status = status
        self.detail = detail
