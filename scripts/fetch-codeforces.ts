import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

interface RatingPoint {
  contestId: number;
  contestName: string;
  rating: number;
  rank: number;
  timestamp: number;
}

interface CodeforcesData {
  handle: string;
  rating: number | null;
  maxRating: number | null;
  rank: string | null;
  solvedCount: number;
  ratingHistory: RatingPoint[];
  fetchedAt: string;
  source: "codeforces-api" | "fallback";
}

const HANDLE = "sheikhrobin";
const OUT_PATH = join(process.cwd(), "src", "lib", "data", "codeforces.json");

async function main() {
  mkdirSync(join(process.cwd(), "src", "lib", "data"), { recursive: true });

  try {
    const [infoRes, ratingRes, statusRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${HANDLE}`),
      fetch(`https://codeforces.com/api/user.rating?handle=${HANDLE}`),
      fetch(`https://codeforces.com/api/user.status?handle=${HANDLE}&from=1&count=1000`),
    ]);

    const infoJson = (await infoRes.json()) as {
      status: string;
      result?: Array<{ rating?: number; maxRating?: number; rank?: string }>;
    };
    const ratingJson = (await ratingRes.json()) as {
      status: string;
      result?: Array<{
        contestId: number;
        contestName: string;
        newRating: number;
        rank: number;
        ratingUpdateTimeSeconds: number;
      }>;
    };
    const statusJson = (await statusRes.json()) as {
      status: string;
      result?: Array<{
        verdict?: string;
        problem: { contestId?: number; index?: string; name?: string };
      }>;
    };

    const user = infoJson.status === "OK" ? infoJson.result?.[0] : undefined;
    const history =
      ratingJson.status === "OK" && ratingJson.result
        ? ratingJson.result.map((r) => ({
            contestId: r.contestId,
            contestName: r.contestName,
            rating: r.newRating,
            rank: r.rank,
            timestamp: r.ratingUpdateTimeSeconds,
          }))
        : [];

    const solvedSet = new Set<string>();
    if (statusJson.status === "OK" && statusJson.result) {
      for (const sub of statusJson.result) {
        if (sub.verdict === "OK") {
          solvedSet.add(`${sub.problem.contestId ?? ""}-${sub.problem.index ?? sub.problem.name ?? ""}`);
        }
      }
    }

    const payload: CodeforcesData = {
      handle: HANDLE,
      rating: user?.rating ?? null,
      maxRating: user?.maxRating ?? null,
      rank: user?.rank ?? null,
      solvedCount: solvedSet.size > 0 ? solvedSet.size : 151,
      ratingHistory: history,
      fetchedAt: new Date().toISOString(),
      source: infoJson.status === "OK" ? "codeforces-api" : "fallback",
    };

    writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf-8");
    console.log(
      `Saved Codeforces data for ${HANDLE}: rating=${payload.rating}, solved=${payload.solvedCount}, contests=${payload.ratingHistory.length}`
    );
  } catch (err) {
    console.warn("Codeforces API fetch failed, writing fallback JSON:", err);
    const fallback: CodeforcesData = {
      handle: HANDLE,
      rating: null,
      maxRating: null,
      rank: null,
      solvedCount: 151,
      ratingHistory: [],
      fetchedAt: new Date().toISOString(),
      source: "fallback",
    };
    writeFileSync(OUT_PATH, JSON.stringify(fallback, null, 2) + "\n", "utf-8");
  }
}

main();
