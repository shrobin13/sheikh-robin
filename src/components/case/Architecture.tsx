"use client";

import { motion, type MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function ScrollSvgDiagram({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: (pathLength: MotionValue<number> | undefined) => React.ReactNode;
}) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "center 45%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="border-t border-[#8A8174]/20 pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h3 className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase">
          {title}
        </h3>
        <span className="font-mono text-[11px] text-[#8A8174]">{subtitle}</span>
      </div>
      {children(reducedMotion ? undefined : pathLength)}
    </div>
  );
}

export function Architecture({ slug }: { slug: string }) {
  if (slug !== "notekoi") {
    return (
      <section aria-labelledby="arch-heading" className="mt-16 space-y-8">
        <h2
          id="arch-heading"
          className="font-display text-3xl md:text-4xl text-[#F2E9DC]"
        >
          Architecture Overview
        </h2>
        <ScrollSvgDiagram
          title="System Data Flow"
          subtitle={slug.toUpperCase()}
        >
          {(pathLength) => (
            <svg
              viewBox="0 0 680 120"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label={`Architecture flow for ${slug}`}
            >
              <rect x="10" y="30" width="140" height="54" fill="#12100E" stroke="#8A8174" strokeOpacity="0.4" />
              <text x="80" y="61" textAnchor="middle" fill="#F2E9DC" fontSize="11" fontFamily="monospace">
                CLIENT / UI
              </text>

              <motion.path
                d="M 150 57 L 250 57"
                stroke="#E2552D"
                strokeWidth="1.5"
                fill="none"
                style={pathLength ? { pathLength } : undefined}
              />

              <rect x="250" y="30" width="160" height="54" fill="#12100E" stroke="#8A8174" strokeOpacity="0.4" />
              <text x="330" y="61" textAnchor="middle" fill="#F2E9DC" fontSize="11" fontFamily="monospace">
                GUARDS / VALIDATION
              </text>

              <motion.path
                d="M 410 57 L 510 57"
                stroke="#E2552D"
                strokeWidth="1.5"
                fill="none"
                style={pathLength ? { pathLength } : undefined}
              />

              <rect x="510" y="30" width="160" height="54" fill="#12100E" stroke="#C9A66B" strokeOpacity="0.5" />
              <text x="590" y="61" textAnchor="middle" fill="#C9A66B" fontSize="11" fontFamily="monospace">
                STATE / PERSISTENCE
              </text>
            </svg>
          )}
        </ScrollSvgDiagram>
      </section>
    );
  }

  return (
    <section aria-labelledby="arch-heading" className="mt-16 space-y-10">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-[#8A8174] uppercase">
          SYSTEM BLUEPRINTS
        </p>
        <h2
          id="arch-heading"
          className="mt-2 font-display text-3xl md:text-4xl text-[#F2E9DC]"
        >
          Architecture Diagrams
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* 1. RBAC 6-role model */}
        <ScrollSvgDiagram
          title="01 / RBAC Six-Role Hierarchy"
          subtitle="Scoped Capability Guards"
        >
          {(pathLength) => (
            <svg
              viewBox="0 0 440 210"
              className="w-full h-auto"
              role="img"
              aria-label="NoteKoi 6-role RBAC hierarchy"
            >
              {[
                { x: 140, y: 10, label: "SUPER_ADMIN" },
                { x: 140, y: 65, label: "INSTITUTE_ADMIN" },
                { x: 40, y: 120, label: "DEPT_ADMIN" },
                { x: 240, y: 120, label: "MODERATOR" },
                { x: 40, y: 170, label: "CR" },
                { x: 240, y: 170, label: "STUDENT" },
              ].map((node) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="150"
                    height="30"
                    fill="#12100E"
                    stroke="#8A8174"
                    strokeOpacity="0.4"
                  />
                  <text
                    x={node.x + 75}
                    y={node.y + 19}
                    textAnchor="middle"
                    fill="#F2E9DC"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              <motion.path
                d="M 215 40 L 215 65 M 215 95 L 115 120 M 215 95 L 315 120 M 115 150 L 115 170 M 315 150 L 315 170"
                stroke="#E2552D"
                strokeWidth="1.5"
                fill="none"
                style={pathLength ? { pathLength } : undefined}
              />
            </svg>
          )}
        </ScrollSvgDiagram>

        {/* 2. ER Diagram */}
        <ScrollSvgDiagram
          title="02 / Relational ER Model"
          subtitle="PostgreSQL + Prisma"
        >
          {(pathLength) => (
            <svg
              viewBox="0 0 440 210"
              className="w-full h-auto"
              role="img"
              aria-label="NoteKoi PostgreSQL entity relationship diagram"
            >
              {[
                { x: 15, y: 20, label: "Institution" },
                { x: 165, y: 20, label: "Department" },
                { x: 315, y: 20, label: "Course" },
                { x: 165, y: 130, label: "Resource" },
                { x: 315, y: 130, label: "ReviewQueue" },
                { x: 15, y: 130, label: "User (6 Roles)" },
              ].map((node) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="110"
                    height="36"
                    fill="#12100E"
                    stroke="#C9A66B"
                    strokeOpacity="0.45"
                  />
                  <text
                    x={node.x + 55}
                    y={node.y + 22}
                    textAnchor="middle"
                    fill="#F2E9DC"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              <motion.path
                d="M 125 38 L 165 38 M 275 38 L 315 38 M 370 56 L 370 95 L 220 95 L 220 130 M 125 148 L 165 148 M 275 148 L 315 148"
                stroke="#E2552D"
                strokeWidth="1.5"
                fill="none"
                style={pathLength ? { pathLength } : undefined}
              />
            </svg>
          )}
        </ScrollSvgDiagram>

        {/* 3. Auth Flow */}
        <ScrollSvgDiagram
          title="03 / Auth & Token Rotation"
          subtitle="JWT + Email OTP"
        >
          {(pathLength) => (
            <svg
              viewBox="0 0 440 160"
              className="w-full h-auto"
              role="img"
              aria-label="NoteKoi JWT access and refresh token flow"
            >
              {[
                { x: 10, y: 55, label: "OTP Verify" },
                { x: 155, y: 20, label: "Access JWT" },
                { x: 155, y: 95, label: "Refresh Token" },
                { x: 310, y: 55, label: "Redis Revoke" },
              ].map((node) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="118"
                    height="36"
                    fill="#12100E"
                    stroke="#8A8174"
                    strokeOpacity="0.4"
                  />
                  <text
                    x={node.x + 59}
                    y={node.y + 22}
                    textAnchor="middle"
                    fill="#F2E9DC"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              <motion.path
                d="M 128 73 L 155 38 M 128 73 L 155 113 M 273 113 L 310 73"
                stroke="#E2552D"
                strokeWidth="1.5"
                fill="none"
                style={pathLength ? { pathLength } : undefined}
              />
            </svg>
          )}
        </ScrollSvgDiagram>

        {/* 4. Redis Caching */}
        <ScrollSvgDiagram
          title="04 / Redis Read-Through Cache"
          subtitle="Low-Latency Feeds"
        >
          {(pathLength) => (
            <svg
              viewBox="0 0 440 160"
              className="w-full h-auto"
              role="img"
              aria-label="NoteKoi Redis caching architecture"
            >
              {[
                { x: 10, y: 55, label: "GET /notes" },
                { x: 155, y: 20, label: "Redis Hit" },
                { x: 155, y: 95, label: "Postgres Query" },
                { x: 310, y: 55, label: "JSON Response" },
              ].map((node) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="118"
                    height="36"
                    fill="#12100E"
                    stroke="#8A8174"
                    strokeOpacity="0.4"
                  />
                  <text
                    x={node.x + 59}
                    y={node.y + 22}
                    textAnchor="middle"
                    fill="#F2E9DC"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              <motion.path
                d="M 128 73 L 155 38 M 273 38 L 310 73 M 128 73 L 155 113 M 273 113 L 310 73"
                stroke="#C9A66B"
                strokeWidth="1.5"
                fill="none"
                style={pathLength ? { pathLength } : undefined}
              />
            </svg>
          )}
        </ScrollSvgDiagram>
      </div>
    </section>
  );
}
