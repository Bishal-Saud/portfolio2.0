
"use client";

import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const article_ID = params.articlesId;

  return (
    <div>
      <h2>Read More {article_ID}</h2>
    </div>
  );
}
