import {
  Award,
  Handshake,
  Leaf,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { values } from "@/lib/company-content";

export const valueIcons = {
  Integrity: ShieldCheck,
  Innovation: Lightbulb,
  Sustainability: Leaf,
  Resilience: RefreshCw,
  Partnership: Handshake,
  Excellence: Award,
} satisfies Record<(typeof values)[number]["name"], LucideIcon>;
