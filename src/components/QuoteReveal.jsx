import { useEffect, useRef, useState } from "react";

const quote =
  "Nothing comes from nothing, Thieflet; no story comes from nowhere; new stories are born from old—it is the new combinations that make them new.";

export default function QuoteReveal() {
  const sectionRef = useRef(null);

  // Keep the original word structure and layout.
  const words = quote.split(" ");

  const [visible, setVisible] = useState(false);

  /* =====================================================
     REVEAL ON SCROLL

     Starts when the top of the section reaches 82% of the
     screen height. This matches the old GSAP trigger
     "top 82%". Reverses when you scroll back up.
  ===================================================== */

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -18% 0px", threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quote"
      data-cursor-theme="light"
      className={`
        quote-reveal
        ${visible ? "is-visible" : ""}

        relative
        z-10

        flex
        h-auto
        w-full
        min-h-[100svh]
        items-center

        overflow-visible

        border-0
        bg-[#F5E6CC]

        px-6
        py-12

        text-[#704214]

        outline-none

        sm:px-10
        sm:py-14

        md:h-[100svh]
        md:min-h-[100svh]
        md:overflow-hidden
        md:px-16
        md:py-16

        lg:px-20
        lg:py-20

        xl:px-24

        [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!h-auto
        [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!min-h-[100svh]
        [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!overflow-visible
        [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!px-8
        [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!py-6
      `}
    >
      {/* ========================================
          COLOR WASH

          Matches the other quote sections.
          Absolute positioning preserves layout.
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          quote-reveal__wash
          pointer-events-none
          absolute
          inset-0
          z-0

          bg-[#9C645E]
        "
      />

      {/* ========================================
          ORIGINAL CONTENT CONTAINER

          Same width, alignment, and spacing.
      ======================================== */}

      <div
        className="
          relative
          z-10

          mx-auto
          w-full
          max-w-[1500px]
        "
      >
        {/* ========================================
            SECTION LABEL
        ======================================== */}

        <div
          className="
            mb-7
            flex
            items-center
            gap-4

            sm:mb-9

            md:mb-12

            lg:mb-14

            [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!mb-4
          "
        >
          <span
            aria-hidden="true"
            className="
              quote-reveal__line
              block
              h-px
              w-10

              bg-[#704214]

              sm:w-14

              [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!w-8
            "
          />

          <p
            className="
              section-body
              quote-reveal__label
              text-[0.9rem]
              font-bold
              uppercase
              tracking-[0.18em]

              text-[#704214]

              sm:text-[1rem]

              [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!text-[0.78rem]
            "
          >
            A Thought on Stories
          </p>
        </div>

        {/* ========================================
            QUOTE

            Original text, font sizing, line height,
            letter spacing, and word layout retained.
        ======================================== */}

        <blockquote
          aria-label={`${quote} Salman Rushdie, Haroun and the Sea of Stories`}
          className="m-0"
        >
          <p
            aria-hidden="true"
            className="
              m-0
              quote-reveal__text
              max-w-[1400px]

              font-['Book_Antiqua','Palatino_Linotype',Palatino,serif]

              text-[clamp(2rem,8.6vw,2.5rem)]

              font-normal

              leading-[1.06]

              tracking-[-0.035em]

              md:text-[clamp(2.4rem,5.1vw,5.8rem)]
              md:leading-[1.04]

              [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!text-[clamp(1.8rem,4.2vw,2.35rem)]

              [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!leading-[1.05]
            "
          >
            {/* ========================================
                OPENING QUOTATION MARK

                Same position and dimensions.
            ======================================== */}

            <span
              aria-hidden="true"
              className="
                quote-word
                quote-reveal__mark
                mb-5
                block

                h-8
                w-fit

                font-['Georgia',serif]

                text-[1.45em]

                font-bold
                leading-[0.65]

                sm:mb-10
                sm:h-10
                sm:text-[1.6em]

                md:mb-12

                [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!mb-4

                [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!h-6

                [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!text-[1.35em]
              "
            >
              “
            </span>

            {/* ========================================
                QUOTE WORDS

                Keeping inline-block and non-breaking
                spaces preserves the existing wrapping.
            ======================================== */}

            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="
                  quote-word
                  inline-block
                "
              >
                {word}

                {index !== words.length - 1 && "\u00A0"}
              </span>
            ))}
          </p>

          {/* ========================================
              AUTHOR

              Same original position and spacing.
          ======================================== */}

          <footer
            aria-hidden="true"
            className="
              quote-author
              quote-reveal__author
              mt-7

              flex
              flex-col
              items-start

              gap-1

              text-[#566735]

              sm:mt-10

              md:mt-14

              [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!mt-5
            "
          >
            <cite
              className="
                section-body

                not-italic

                text-[1.1rem]
                font-semibold

                text-inherit

                sm:text-[1.4rem]

                [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!text-[1rem]
              "
            >
              Salman Rushdie
            </cite>

            <span
              className="
                section-body

                text-[1rem]
                italic

                text-inherit
                opacity-75

                sm:text-[1.2rem]

                [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!text-[0.9rem]
              "
            >
              Haroun and the Sea of Stories
            </span>
          </footer>
        </blockquote>
      </div>

      {/* ========================================
          DECORATIVE CORNER

          Same exact position and size.
          Only the border colour changes.
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          bottom-6
          right-6
          z-20
          quote-reveal__corner
          hidden

          h-16
          w-16

          border-b
          border-r
          border-[#704214]/30

          md:block

          lg:bottom-10
          lg:right-10

          [@media(max-width:1023px)_and_(orientation:landscape)_and_(max-height:600px)]:!hidden
        "
      />
    </section>
  );
}