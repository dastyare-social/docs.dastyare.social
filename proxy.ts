import { NextRequest, NextResponse } from "next/server";
import { isMarkdownPreferred, rewritePath } from "fumadocs-core/negotiation";
import { docsContentRoute } from "@/lib/shared";

const docBases = ["/ds-cs", "/ds-sh"];

const suffixRewrites = docBases.map(
  (base) =>
    rewritePath(`${base}{/*path}.md`, `${docsContentRoute}{/*path}/content.md`)
      .rewrite,
);

const negotiateRewrites = docBases.map(
  (base) =>
    rewritePath(`${base}{/*path}`, `${docsContentRoute}{/*path}/content.md`)
      .rewrite,
);

export default function proxy(request: NextRequest) {
  for (const rewrite of suffixRewrites) {
    const result = rewrite(request.nextUrl.pathname);
    if (result) {
      return NextResponse.rewrite(new URL(result, request.nextUrl));
    }
  }

  if (isMarkdownPreferred(request)) {
    for (const rewrite of negotiateRewrites) {
      const result = rewrite(request.nextUrl.pathname);

      if (result) {
        return NextResponse.rewrite(new URL(result, request.nextUrl), {
          // this URL has two representations, selected by `Accept`
          headers: { Vary: "Accept" },
        });
      }
    }
  }

  return NextResponse.next();
}
