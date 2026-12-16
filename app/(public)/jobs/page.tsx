import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Form from "next/form";
import { Suspense } from "react";
import { notFound } from "next/navigation";

const JOB_TYPES = ["FULL_TIME", "PART_TIME", "INTERNSHIP", "CONTRACT"] as const;

type Props = {
  searchParams: Promise<{ domain?: string; type?: string; q?: string }>;
};

async function JobList({ searchParams }: Props) {
  const { domain, type, q } = await searchParams;

  // returns the matching value if it's allowed, otherwise undefined
  const validType = JOB_TYPES.find((t) => t === type);

  const jobs = await prisma.job.findMany({
    where: {
      status: "OPEN",
      domain: domain
        ? { equals: domain, mode: "insensitive" }
        : undefined,
      type: validType,
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" } },
              { company: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  // TODO: if jobs.length === 0, return the empty-state message
  if (jobs.length === 0) {
    return (
      <div>
        <p>No jobs match your filters.</p>
        <Link href="/jobs">Clear filters</Link>
      </div>
    );
  }
  return (
    <ul>
      {jobs.map((job) => (
        <li key={job.id}>
          <Link href={`/jobs/${job.id}`}>
            <h3>{job.title}</h3>
          </Link>
          <p>
            {job.company} · {job.location} · {job.type}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function JobsPage({ searchParams }: Props) {
  return (
    <div>
      <h1>Open jobs</h1>

      <Form action="/jobs">
        <input name="q" placeholder="Search title or company" />
     
        <input name="domain" placeholder="enter the domain" />      

        <select name="type">
                  
                  <option value="FULL_TIME">FULL TIME EMPLOYMENT</option>
                  <option value="PART_TIME">PART TIME EMPLOYMENT</option>
                  <option value="INTERNSHIP">INTERNSHIP</option>
                  <option value="CONTRACT">CONTRACT</option>
                  <option value="">All types</option>
        </select>
        {/* TODO: <select name="domain"> with an "All" option (value="") */}
        {/* TODO: <select name="type"> with an "All" option (value="") */}
        <button type="submit">Apply filters</button>
      </Form>

      <Suspense fallback={<p>Loading jobs...</p>}>
        <JobList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}