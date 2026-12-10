"""Shared Markdown sanitizer for CJK punctuation flanking bold spans."""
import re

_PUNCT_BOUNDARY_RE = re.compile(r"^[\W_]|[\W_]$")
_TOKEN_RE = re.compile(r"(`[^`\n]+`)|(\*\*([^*\n|]+?)\*\*)")
_MD_LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")


def sanitize_cjk_bold(text: str) -> str:
    """Convert punctuation-flanked Markdown bold spans to <strong> without crossing code spans or table pipes."""
    out_lines = []
    in_fence = False
    for line in text.replace("\r\n", "\n").split("\n"):
        if line.strip().startswith("```"):
            in_fence = not in_fence
            out_lines.append(line)
            continue
        if not in_fence and "**" in line:
            def _repl(m):
                if m.group(1) is not None:
                    return m.group(1)
                inner = m.group(3)
                if _PUNCT_BOUNDARY_RE.search(inner):
                    rendered = _MD_LINK_RE.sub(r'<a href="\2">\1</a>', inner)
                    return f"<strong>{rendered}</strong>"
                return m.group(0)
            line = _TOKEN_RE.sub(_repl, line)
        out_lines.append(line)
    return "\n".join(out_lines)
