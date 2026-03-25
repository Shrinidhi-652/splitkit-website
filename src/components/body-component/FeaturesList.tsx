"use client";

import {
  ArrowArcLeftIcon,
  ChatTeardropTextIcon,
  ScalesIcon,
  ScrollIcon,
} from "@phosphor-icons/react";
import FeatureItem from "./FeatureItem";

export default function FeaturesList() {
  return (
    <div className="w-full flex flex-col justify-center items-center gap-[32px]">
      <FeatureItem
        title="All your splits in one place"
        desc="Keep every shared expense organized so nothing gets forgotten during the trip."
        icon={<ScrollIcon size={20} weight="bold" />}
      />

      <FeatureItem
        title="Describe the split. We’ll do the math"
        desc="Type the expense naturally and SplitKit automatically figures out who owes what."
        icon={<ChatTeardropTextIcon size={20} weight="bold" />}
      />

      <FeatureItem
        title="Know exactly who owes what..."
        desc="Balances update instantly so everyone always knows where things stand."
        icon={<ScalesIcon size={20} weight="bold" />}
      />
    </div>
  );
}
