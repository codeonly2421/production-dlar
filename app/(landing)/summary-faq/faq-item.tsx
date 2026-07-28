import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

type Props = {
  question: string;
  answer: string;
};

export default function FAQItem({ question, answer }: Props) {
  return (
    <AccordionItem
      value={question}
      className="
        rounded-xl
        border
        border-slate-200
        bg-white
        px-6
        shadow-sm
        transition-all
        duration-300
        hover:shadow-md
      "
    >
      <AccordionTrigger
        className="
          py-6
          text-left
          text-lg
          font-semibold
          leading-7
          text-slate-900
          hover:no-underline

          [&[data-state=open]]:text-[#004AAD]

          [&[data-state=open]>svg]:rotate-180

          [&>svg]:h-5
          [&>svg]:w-5
          [&>svg]:text-[#004AAD]
          [&>svg]:transition-transform
          [&>svg]:duration-300
        "
      >
        {question}
      </AccordionTrigger>

      <AccordionContent
        className="
          pb-8
          text-base
          leading-7
          text-slate-600
        "
      >
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
