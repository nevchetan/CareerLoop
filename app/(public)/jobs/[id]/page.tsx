import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type IdParam = {
  params: Promise<{ id: string }>;
};

async function JobContent({ params }: IdParam) {
  const { id } = await params;

  const job = await prisma.job.findUnique({
    where: { id },
  });

  if (!job) {
    notFound();
  }

  return (
    <div>
      <h1>{job.title}</h1>
      <p>
        {job.company} · {job.location} · {job.type}
      </p>
      <p>Domain: {job.domain}</p>
      <p>{job.description}</p>
    </div>
  );
}

export default function JobDetailsPage({ params }: IdParam) {
  return (
    <div>
      <Link href="/jobs">← Back to jobs</Link>
      <Suspense fallback={<p>Loading job...</p>}>
        <JobContent params={params} />
      </Suspense>
    </div>
  );
}