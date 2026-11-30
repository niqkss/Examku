"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

export type AvatarExpression =
  | "thinking"
  | "ready"
  | "correct"
  | "wrong"
  | "review"
  | "completed";

type SubjectAvatarProps = {
  subjectId: string;
  state?: AvatarExpression;
  size?: number;
  className?: string;
};

type SubjectTheme = {
  bgStart: string;
  bgEnd: string;
  ring: string;
  bodyFill: string;
  bodyStroke: string;
  accent: string;
  label: string;
};

function getTheme(subjectId: string): SubjectTheme {
  switch (subjectId) {
    case "biology":
      return {
        bgStart: "#dcfce7",
        bgEnd: "#bbf7d0",
        ring: "#16a34a",
        bodyFill: "#22c55e",
        bodyStroke: "#15803d",
        accent: "#86efac",
        label: "Biology Badge",
      };
    case "chemistry":
      return {
        bgStart: "#ccfbf1",
        bgEnd: "#99f6e4",
        ring: "#0d9488",
        bodyFill: "#14b8a6",
        bodyStroke: "#0f766e",
        accent: "#5eead4",
        label: "Chemistry Badge",
      };
    case "physics":
      return {
        bgStart: "#e0f2fe",
        bgEnd: "#bae6fd",
        ring: "#0284c7",
        bodyFill: "#0ea5e9",
        bodyStroke: "#0369a1",
        accent: "#7dd3fc",
        label: "Physics Badge",
      };
    case "matematik":
    case "addmaths":
    case "math":
      return {
        bgStart: "#fef3c7",
        bgEnd: "#fde68a",
        ring: "#d97706",
        bodyFill: "#f59e0b",
        bodyStroke: "#b45309",
        accent: "#fcd34d",
        label: "Mathematics Badge",
      };
    case "sejarah":
      return {
        bgStart: "#ffe4e6",
        bgEnd: "#fecdd3",
        ring: "#e11d48",
        bodyFill: "#f43f5e",
        bodyStroke: "#be123c",
        accent: "#fda4af",
        label: "Sejarah Badge",
      };
    default:
      return {
        bgStart: "#ede9fe",
        bgEnd: "#ddd6fe",
        ring: "#7c3aed",
        bodyFill: "#8b5cf6",
        bodyStroke: "#6d28d9",
        accent: "#c4b5fd",
        label: "SPM Subject Badge",
      };
  }
}

function AvatarFace({
  state,
  cx,
  cy,
}: {
  state: AvatarExpression;
  cx: number;
  cy: number;
}) {
  const eyeY = cy - 3;
  const mouthY = cy + 7;

  if (state === "correct" || state === "completed") {
    return (
      <g>
        {/* Happy curved eyes */}
        <path
          d={`M${cx - 11},${eyeY + 1} Q${cx - 7.5},${eyeY - 4} ${cx - 4},${eyeY + 1}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d={`M${cx + 4},${eyeY + 1} Q${cx + 7.5},${eyeY - 4} ${cx + 11},${eyeY + 1}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Rosy cheeks */}
        <circle cx={cx - 12} cy={cy + 3} r="2.6" fill="#fb7185" opacity="0.65" />
        <circle cx={cx + 12} cy={cy + 3} r="2.6" fill="#fb7185" opacity="0.65" />
        {/* Big cheerful smile */}
        <path
          d={`M${cx - 7},${mouthY - 2} Q${cx},${mouthY + 6} ${cx + 7},${mouthY - 2}`}
          fill="#0f172a"
          stroke="#0f172a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (state === "wrong") {
    return (
      <g>
        {/* Gentle >< / oops eyes */}
        <path
          d={`M${cx - 10},${eyeY - 2} L${cx - 5},${eyeY + 1} L${cx - 10},${eyeY + 4}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M${cx + 10},${eyeY - 2} L${cx + 5},${eyeY + 1} L${cx + 10},${eyeY + 4}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Wavy encouraging mouth */}
        <path
          d={`M${cx - 6},${mouthY + 1} Q${cx - 2},${mouthY - 2} ${cx},${mouthY + 1} Q${cx + 2},${mouthY + 4} ${cx + 6},${mouthY + 1}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Sweat drop */}
        <path
          d={`M${cx + 15},${eyeY - 6} C${cx + 18},${eyeY - 1} ${cx + 18},${eyeY + 3} ${cx + 15},${eyeY + 3} C${cx + 12},${eyeY + 3} ${cx + 12},${eyeY - 1} ${cx + 15},${eyeY - 6} Z`}
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth="1"
        />
      </g>
    );
  }

  if (state === "review") {
    return (
      <g>
        {/* Focused glasses */}
        <rect
          x={cx - 13}
          y={eyeY - 4}
          width="10"
          height="8"
          rx="2.5"
          fill="#ffffff"
          fillOpacity="0.45"
          stroke="#0f172a"
          strokeWidth="1.8"
        />
        <rect
          x={cx + 3}
          y={eyeY - 4}
          width="10"
          height="8"
          rx="2.5"
          fill="#ffffff"
          fillOpacity="0.45"
          stroke="#0f172a"
          strokeWidth="1.8"
        />
        <line x1={cx - 3} y1={eyeY} x2={cx + 3} y2={eyeY} stroke="#0f172a" strokeWidth="1.8" />
        <circle cx={cx - 8} cy={eyeY} r="1.8" fill="#0f172a" />
        <circle cx={cx + 8} cy={eyeY} r="1.8" fill="#0f172a" />
        {/* Determined smirk */}
        <path
          d={`M${cx - 5},${mouthY} Q${cx + 1},${mouthY + 3} ${cx + 6},${mouthY - 1}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (state === "ready") {
    return (
      <g>
        {/* Confident bright eyes */}
        <circle cx={cx - 7.5} cy={eyeY} r="2.7" fill="#0f172a" />
        <circle cx={cx + 7.5} cy={eyeY} r="2.7" fill="#0f172a" />
        <circle cx={cx - 6.6} cy={eyeY - 1} r="0.9" fill="#ffffff" />
        <circle cx={cx + 8.4} cy={eyeY - 1} r="0.9" fill="#ffffff" />
        {/* Confident grin */}
        <path
          d={`M${cx - 6},${mouthY - 1} Q${cx},${mouthY + 4.5} ${cx + 6},${mouthY - 1}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    );
  }

  // Default "thinking" expression
  return (
    <g>
      <circle cx={cx - 7.5} cy={eyeY} r="2.5" fill="#0f172a" />
      <circle cx={cx + 7.5} cy={eyeY} r="2.5" fill="#0f172a" />
      <circle cx={cx - 6.8} cy={eyeY - 0.8} r="0.85" fill="#ffffff" />
      <circle cx={cx + 8.2} cy={eyeY - 0.8} r="0.85" fill="#ffffff" />
      {/* Raised eyebrow on right */}
      <path
        d={`M${cx + 4},${eyeY - 5} Q${cx + 8},${eyeY - 7} ${cx + 11},${eyeY - 4.5}`}
        fill="none"
        stroke="#0f172a"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Thoughtful small smile */}
      <path
        d={`M${cx - 4},${mouthY} Q${cx},${mouthY + 2.5} ${cx + 5},${mouthY - 0.5}`}
        fill="none"
        stroke="#0f172a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

function StateBadge({ state }: { state: AvatarExpression }) {
  if (state === "correct") {
    return (
      <g transform="translate(72, 12)">
        <circle cx="10" cy="10" r="10" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
        <path
          d="M5.5,10 L8.5,13 L14.5,7"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }
  if (state === "completed") {
    return (
      <g transform="translate(68, 8)">
        <circle cx="12" cy="12" r="11" fill="#eab308" stroke="#ffffff" strokeWidth="2" />
        <path
          d="M12,5 L14,9.5 L18.8,10 L15.2,13.2 L16.2,18 L12,15.5 L7.8,18 L8.8,13.2 L5.2,10 L10,9.5 Z"
          fill="#ffffff"
        />
      </g>
    );
  }
  if (state === "wrong") {
    return (
      <g transform="translate(72, 12)">
        <circle cx="10" cy="10" r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
        <text
          x="10"
          y="14"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13"
          fontWeight="900"
        >
          !
        </text>
      </g>
    );
  }
  if (state === "review") {
    return (
      <g transform="translate(72, 12)">
        <circle cx="10" cy="10" r="10" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
        <path
          d="M14,10 A4,4 0 1,1 12,6.5 M12,4.5 L12.5,7 L10,7.2"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }
  if (state === "ready") {
    return (
      <g transform="translate(72, 12)">
        <circle cx="10" cy="10" r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
        <path d="M11,4.5 L7,10.5 H10.5 L9.5,15.5 L13.5,9.5 H10 Z" fill="#ffffff" />
      </g>
    );
  }
  return null;
}

export const SubjectAvatar = ({
  subjectId,
  state = "thinking",
  size = 72,
  className,
}: SubjectAvatarProps) => {
  const uid = useId().replace(/:/g, "");
  const gradId = `subj-bg-${uid}`;
  const theme = getTheme(subjectId);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${theme.label} (${state})`}
      className={cn("shrink-0 select-none drop-shadow-sm", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={theme.bgStart} />
          <stop offset="100%" stopColor={theme.bgEnd} />
        </linearGradient>
      </defs>

      {/* Outer circular badge */}
      <circle
        cx="50"
        cy="50"
        r="44"
        fill={`url(#${gradId})`}
        stroke={theme.ring}
        strokeWidth="3.5"
      />

      {/* Subject-specific character silhouette */}
      {subjectId === "biology" && (
        <g>
          {/* Leaf + Cell Buddy */}
          <path
            d="M24,60 C22,34 42,20 68,24 C74,48 64,74 38,76 C30,76 25,68 24,60 Z"
            fill={theme.bodyFill}
            stroke={theme.bodyStroke}
            strokeWidth="2.8"
          />
          {/* Leaf vein / DNA accent */}
          <path
            d="M28,68 Q46,50 66,26"
            fill="none"
            stroke={theme.accent}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="50" cy="52" r="19" fill="#dcfce7" fillOpacity="0.9" />
          <AvatarFace state={state} cx={50} cy={52} />
        </g>
      )}

      {subjectId === "chemistry" && (
        <g>
          {/* Bubbling Erlenmeyer Flask Buddy */}
          <rect
            x="41"
            y="20"
            width="18"
            height="14"
            rx="3"
            fill="#ffffff"
            stroke={theme.bodyStroke}
            strokeWidth="2.6"
          />
          <rect
            x="38"
            y="18"
            width="24"
            height="5"
            rx="2.5"
            fill={theme.accent}
            stroke={theme.bodyStroke}
            strokeWidth="2"
          />
          <path
            d="M42,34 L25,67 C23,72 26,78 32,78 H68 C74,78 77,72 75,67 L58,34 Z"
            fill="#ffffff"
            stroke={theme.bodyStroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Teal reagent liquid inside flask */}
          <path
            d="M32,54 H68 L74,67 C75.5,71 73,76 68,76 H32 C27,76 24.5,71 26,67 Z"
            fill={theme.accent}
          />
          <circle cx="38" cy="43" r="3" fill={theme.bodyFill} opacity="0.8" />
          <circle cx="59" cy="39" r="2.2" fill={theme.bodyFill} opacity="0.8" />
          <AvatarFace state={state} cx={50} cy={62} />
        </g>
      )}

      {subjectId === "physics" && (
        <g>
          {/* Atom Orbital + Core Buddy */}
          <ellipse
            cx="50"
            cy="50"
            rx="33"
            ry="13"
            transform="rotate(-28 50 50)"
            fill="none"
            stroke={theme.bodyStroke}
            strokeWidth="2.3"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="33"
            ry="13"
            transform="rotate(28 50 50)"
            fill="none"
            stroke={theme.bodyStroke}
            strokeWidth="2.3"
          />
          <circle cx="22" cy="35" r="3.6" fill="#facc15" stroke={theme.bodyStroke} strokeWidth="1.5" />
          <circle cx="78" cy="65" r="3.6" fill="#facc15" stroke={theme.bodyStroke} strokeWidth="1.5" />
          <circle
            cx="50"
            cy="50"
            r="20"
            fill="#e0f2fe"
            stroke={theme.bodyStroke}
            strokeWidth="2.8"
          />
          <AvatarFace state={state} cx={50} cy={50} />
        </g>
      )}

      {(subjectId === "matematik" || subjectId === "addmaths" || subjectId === "math") && (
        <g>
          {/* Geometric Hexagon + Pi/Sigma Buddy */}
          <polygon
            points="50,18 77,34 77,66 50,82 23,66 23,34"
            fill={theme.bodyFill}
            stroke={theme.bodyStroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <polygon
            points="50,24 71,36 71,64 50,76 29,64 29,36"
            fill="#fffbeb"
          />
          <text
            x="50"
            y="35"
            textAnchor="middle"
            fill={theme.bodyStroke}
            fontSize="11"
            fontWeight="900"
          >
            {subjectId === "addmaths" ? "∫dx" : "π"}
          </text>
          <AvatarFace state={state} cx={50} cy={55} />
        </g>
      )}

      {subjectId !== "biology" &&
        subjectId !== "chemistry" &&
        subjectId !== "physics" &&
        subjectId !== "matematik" &&
        subjectId !== "addmaths" &&
        subjectId !== "math" && (
          <g>
            {/* Heritage Shield / Scroll Buddy for Sejarah & General */}
            <path
              d="M27,26 H73 V54 C73,69 50,80 50,80 C50,80 27,69 27,54 Z"
              fill={theme.bodyFill}
              stroke={theme.bodyStroke}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M32,31 H68 V53 C68,64 50,73 50,73 C50,73 32,64 32,53 Z"
              fill="#fff1f2"
            />
            <AvatarFace state={state} cx={50} cy={51} />
          </g>
        )}

      {/* Question-state micro badge */}
      <StateBadge state={state} />
    </svg>
  );
};
