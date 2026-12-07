import { useRouter } from "next/dist/client/router";
import React from "react";
import Head from "next/head";
import { StatusPage } from "../../components/StatusPage";

export default function Status() {
  const router = useRouter()
  const slug: string[] = router.query.slug as string[] || [];

  const user = slug.length > 0 ? slug[0] : "";
  const repo = slug.length > 1 ? slug[1] : "";

  return (
    <>
      {/* In the prerendered HTML too, before the router knows the slug */}
      <Head>
        <meta name="robots" content="noindex, follow" key="robots" />
      </Head>
      {user && repo ? <StatusPage user={user} repo={repo} /> : null}
    </>
  );
}