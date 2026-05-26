import { SemanticProfile } from "../../semantic/contracts/semantic.types";

import { JobDescription } from "../contracts/job.types";

/* -------------------------------------------------------------------------- */
/*                              MATCH RESULT                                  */
/* -------------------------------------------------------------------------- */

export type MatchResult = Readonly<{
  score: number;

  breakdown: Readonly<{
    skillMatch: number;
    semanticAlignment: number;
    experienceFit: number;
    missingPenalty: number;
  }>;

  matchedSkills: string[];
  missingSkills: string[];
}>;

/* -------------------------------------------------------------------------- */
/*                        JOB MATCHING ENGINE V3                              */
/* -------------------------------------------------------------------------- */

export class JobMatchingEngine {
  match(
    profile: SemanticProfile,
    job: JobDescription
  ): MatchResult {
    const profileSkills =
      this.extractSkills(profile);

    const requiredSkills =
      this.normalizeSkills(
        job?.requirements?.skills ?? []
      );

    const profileSet = new Set(
      profileSkills
    );

    const matched: string[] = [];
    const missing: string[] = [];

    /* ---------------- FAST MATCHING (O(n)) ---------------- */

    for (const skill of requiredSkills) {
      if (
        this.hasSkill(
          profileSet,
          skill
        )
      ) {
        matched.push(skill);
      } else {
        missing.push(skill);
      }
    }

    /* ---------------- SCORES ---------------- */

    const skillMatch =
      requiredSkills.length
        ? matched.length /
          requiredSkills.length
        : 0;

    const semanticAlignment =
      this.calculateSemanticAlignment(
        profileSkills,
        requiredSkills
      );

    const experienceFit =
      this.calculateExperienceFit(
        profile
      );

    const missingPenalty =
      requiredSkills.length
        ? missing.length /
          requiredSkills.length
        : 0;

    /* ---------------- FINAL SCORE (SAFE WEIGHTING) ---------------- */

    const rawScore =
      skillMatch * 0.5 +
      semanticAlignment * 0.3 +
      experienceFit * 0.2 -
      missingPenalty * 0.2;

    const normalizedScore =
      Math.min(
        1,
        Math.max(
          0,
          rawScore
        )
      );

    return {
      score: Math.round(
        normalizedScore * 100
      ),

      breakdown: {
        skillMatch:
          this.toPercent(
            skillMatch
          ),

        semanticAlignment:
          this.toPercent(
            semanticAlignment
          ),

        experienceFit:
          this.toPercent(
            experienceFit
          ),

        missingPenalty:
          this.toPercent(
            missingPenalty
          ),
      },

      matchedSkills:
        [...matched],

      missingSkills:
        [...missing],
    };
  }

  /* ---------------------------------------------------------------------- */
  /*                           SAFE SKILL CHECK                             */
  /* ---------------------------------------------------------------------- */

  private hasSkill(
    profileSet: Set<string>,
    skill: string
  ): boolean {
    const normalized =
      skill.toLowerCase().trim();

    return (
      profileSet.has(
        normalized
      )
    );
  }

  /* ---------------------------------------------------------------------- */
  /*                        SKILL EXTRACTION                                */
  /* ---------------------------------------------------------------------- */

  private extractSkills(
    profile: SemanticProfile
  ): string[] {
    return (
      profile.skills ?? []
    ).map((s) =>
      (s.name ?? "")
        .toLowerCase()
        .trim()
    );
  }

  /* ---------------------------------------------------------------------- */
  /*                        NORMALIZATION                                   */
  /* ---------------------------------------------------------------------- */

  private normalizeSkills(
    skills: string[]
  ): string[] {
    return (
      skills ?? []
    ).map((s) =>
      s
        .toLowerCase()
        .trim()
    );
  }

  /* ---------------------------------------------------------------------- */
  /*                     SEMANTIC MATCHING                                 */
  /* ---------------------------------------------------------------------- */

  private calculateSemanticAlignment(
    profileSkills: string[],
    required: string[]
  ): number {
    if (!required.length)
      return 0;

    let score = 0;

    for (const req of required) {
      for (const skill of profileSkills) {
        if (
          this.isSemanticMatch(
            skill,
            req
          )
        ) {
          score++;
          break;
        }
      }
    }

    return (
      score /
      required.length
    );
  }

  /* ---------------------------------------------------------------------- */
  /*                     EXPERIENCE FIT                                     */
  /* ---------------------------------------------------------------------- */

  private calculateExperienceFit(
    profile: SemanticProfile
  ): number {
    const exp =
      profile.experiences ??
      [];

    if (!exp.length)
      return 0.2;

    const total =
      exp.reduce(
        (acc, e) =>
          acc +
          (e.confidence ?? 0),
        0
      );

    return Math.min(
      1,
      total /
        exp.length
    );
  }

  /* ---------------------------------------------------------------------- */
  /*                     SEMANTIC RULE ENGINE                               */
  /* ---------------------------------------------------------------------- */

  private isSemanticMatch(
    a: string,
    b: string
  ): boolean {
    if (a === b)
      return true;

    const groups: Record<
      string,
      Set<string>
    > = {
      frontend: new Set([
        "react",
        "vue",
        "angular",
        "html",
        "css",
      ]),

      backend: new Set([
        "node",
        "express",
        "api",
        "nestjs",
      ]),

      database: new Set([
        "sql",
        "postgres",
        "mysql",
        "mongo",
      ]),

      devops: new Set([
        "docker",
        "kubernetes",
        "aws",
        "ci",
      ]),
    };

    for (const group of Object.values(
      groups
    )) {
      if (
        group.has(a) &&
        group.has(b)
      ) {
        return true;
      }
    }

    return false;
  }

  /* ---------------------------------------------------------------------- */
  /*                               UTIL                                     */
  /* ---------------------------------------------------------------------- */

  private toPercent(
    value: number
  ): number {
    return Math.round(
      value * 100
    );
  }
}
