"use client";

import { Content, Header, Item, Root, Trigger } from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const FAQ = () => {
  return (
    <section id="faq" className="relative overflow-hidden py-14 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Najczęstsze pytania."
          description="Wszystko, czego potrzebujesz, żeby podjąć świadomą decyzję."
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <Root type="single" collapsible className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <Item
              key={faq.question}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <Header>
                <Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-ink sm:text-base">
                  {faq.question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-muted transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-green-ink"
                  />
                </Trigger>
              </Header>
              <Content className="overflow-hidden px-6 text-sm leading-relaxed text-muted data-[state=open]:pb-4 data-[state=open]:animate-[accordion-down_0.25s_ease-out] data-[state=closed]:animate-[accordion-up_0.25s_ease-out]">
                {faq.answer}
              </Content>
            </Item>
          ))}
        </Root>
      </div>
    </section>
  );
};
