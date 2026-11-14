"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;
/**
 * A single shaft of green light falls from above the fold, lands on the
 * window's right edge and bursts into a dispersed bloom that spills along
 * the edge and down the side of the frame. It is painted behind the window,
 * so nothing ever leaks inside the app.
 */
export function HeroBeamBackdrop() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none max-sm:opacity-90">
      {/* haze hanging above the window, around the shaft */}
      <div className="absolute bottom-full left-[98%] h-[100vh] w-0">
        {[
          { x: "-9rem", b: "4rem", w: "40rem", h: "24rem", o: 0.09, dur: 27 },
          { x: "4rem", b: "20rem", w: "30rem", h: "20rem", o: 0.06, dur: 34 },
          { x: "-14rem", b: "36rem", w: "46rem", h: "26rem", o: 0.05, dur: 41 },
        ].map((cloud) => (
          <motion.div
            key={cloud.dur}
            className="absolute left-0 rounded-[50%] blur-[110px]"
            style={{
              width: cloud.w,
              height: cloud.h,
              marginLeft: cloud.x,
              bottom: cloud.b,
              background: `radial-gradient(ellipse at center, rgba(190,250,214,${cloud.o}) 0%, rgba(116,196,147,${cloud.o * 0.5}) 48%, rgba(116,196,147,0) 74%)`,
            }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3.5, delay: 1.5 }}
          />
        ))}
      </div>

      {/* the shaft */}
      <div className="absolute bottom-full left-[98%] h-[104vh]">
        <motion.div
          className="absolute inset-y-0 left-0 w-[44rem] -translate-x-1/2"
          initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          transition={{ duration: 1.15, delay: 0.4, ease: [0.4, 0, 0.7, 1] }}
        >
          {/* the light itself, dispersed through the air */}
          {[
            {
              w: "w-[42rem] max-sm:w-[20rem]",
              blur: "blur-[170px]",
              bg: "linear-gradient(to top, rgba(150,240,190,0.22), rgba(116,196,147,0.12) 58%, rgba(116,196,147,0) 100%)",
            },
            {
              w: "w-[18rem] max-sm:w-[11rem]",
              blur: "blur-[80px]",
              bg: "linear-gradient(to top, rgba(196,250,218,0.34), rgba(150,235,186,0.18) 58%, rgba(150,235,186,0) 100%)",
            },
            {
              w: "w-[6.5rem] max-sm:w-[5rem]",
              blur: "blur-[34px]",
              bg: "linear-gradient(to top, rgba(226,255,238,0.56), rgba(190,250,214,0.3) 60%, rgba(190,250,214,0.04) 92%, rgba(190,250,214,0) 100%)",
            },
            {
              w: "w-[2.2rem] max-sm:w-[1.9rem]",
              blur: "blur-[16px]",
              bg: "linear-gradient(to top, rgba(247,255,251,0.82), rgba(220,253,234,0.52) 62%, rgba(220,253,234,0.08) 94%, rgba(214,252,229,0) 100%)",
            },
            {
              w: "w-[0.35rem]",
              blur: "blur-[7px]",
              bg: "linear-gradient(to top, rgba(255,255,255,0.96), rgba(238,255,246,0.6) 66%, rgba(238,255,246,0.1) 95%, rgba(233,255,242,0) 100%)",
            },
          ].map((layer) => (
            <div
              key={layer.w}
              className={`absolute inset-y-0 left-1/2 -translate-x-1/2 ${layer.w} ${layer.blur}`}
              style={{
                background: layer.bg,
                maskImage: "linear-gradient(to right, transparent 0%, #000 32%, #000 68%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 32%, #000 68%, transparent 100%)",
              }}
            />
          ))}
        </motion.div>

        {/* the falling head: the bright tip that leads the shaft down */}
        <motion.div
          className="absolute left-0 top-full h-[9rem] w-[2.2rem] -translate-x-1/2 -translate-y-full"
          initial={reduce ? false : { y: "-72vh", opacity: 0 }}
          animate={reduce ? { opacity: 0 } : { y: "-9rem", opacity: [0, 1, 1, 1, 0] }}
          transition={{ duration: 1.15, delay: 0.4, ease: [0.45, 0.05, 0.55, 0.95], times: [0, 0.12, 0.6, 0.93, 1] }}
        >
          <div
            className="absolute inset-0 rounded-full blur-[16px]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(200,252,222,0) 0%, rgba(226,255,238,0.55) 52%, rgba(255,255,255,0.95) 92%)",
            }}
          />
          <div className="absolute bottom-0 left-1/2 h-[3.4rem] w-[2.8rem] -translate-x-1/2 rounded-[50%] bg-[#f2fff8] blur-[9px]" />
        </motion.div>

        {/* sparks caught in the shaft */}
        {[
          { x: -74, y: -120, d: 0 },
          { x: 58, y: -212, d: 1.5 },
          { x: -30, y: -318, d: 2.7 },
          { x: 96, y: -392, d: 0.9 },
          { x: -104, y: -468, d: 3.3 },
          { x: 20, y: -536, d: 1.9 },
        ].map((spark) => (
          <motion.span
            key={`${spark.x}-${spark.y}`}
            className="absolute left-0 top-full h-[3px] w-[3px] rounded-full bg-[#e9fff2] blur-[1px]"
            style={{ x: spark.x, y: spark.y }}
            initial={reduce ? false : { opacity: 0 }}
            animate={reduce ? { opacity: 0.4 } : { opacity: [0, 0.75, 0], y: [spark.y, spark.y - 24] }}
            transition={
              reduce
                ? undefined
                : { duration: 7, delay: 2 + spark.d, repeat: Infinity, repeatDelay: spark.d, ease: "easeInOut" }
            }
          />
        ))}
      </div>

      {/* the bloom where the light meets the edge */}
      <div className="absolute left-[98%] top-0 h-0 w-0">
        <motion.div
          className="absolute -ml-[40rem] -mt-[15rem] h-[34rem] w-[92rem] rounded-[50%] blur-[110px] max-sm:-ml-[23rem] max-sm:-mt-[9rem] max-sm:h-[20rem] max-sm:w-[46rem]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(206,253,226,0.46) 0%, rgba(130,214,164,0.22) 34%, rgba(84,168,120,0.07) 62%, rgba(84,168,120,0) 82%)",
          }}
          initial={reduce ? false : { opacity: 0, scaleX: 0.32, scaleY: 0.4 }}
          animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
          transition={{ duration: 1.5, delay: 1.42, ease }}
        />
        <motion.div
          className="absolute -ml-[24rem] -mt-[8rem] h-[18rem] w-[56rem] rounded-[50%] blur-[66px] max-sm:-ml-[14rem] max-sm:-mt-[5rem] max-sm:h-[12rem] max-sm:w-[30rem]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(238,255,246,0.6) 0%, rgba(184,246,210,0.32) 32%, rgba(116,196,147,0) 72%)",
          }}
          initial={reduce ? false : { opacity: 0, scaleX: 0.2, scaleY: 0.5 }}
          animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
          transition={{ duration: 1.3, delay: 1.48, ease }}
        />
        <motion.div
          className="absolute -ml-[8rem] -mt-[3rem] h-[7rem] w-[19rem] rounded-[50%] blur-[28px] max-sm:-ml-[6rem] max-sm:-mt-[2.5rem] max-sm:h-[6rem] max-sm:w-[14rem]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(252,255,253,0.92) 0%, rgba(224,255,238,0.5) 34%, rgba(180,248,206,0) 72%)",
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 1.5, ease }}
        />
      </div>

      {/* rays fanning out from the point of impact, mostly falling left along the edge */}
      <motion.div
        className="absolute left-[98%] top-0 h-[19rem] w-[46rem] -translate-x-1/2 -translate-y-full blur-[2px] max-sm:h-[14rem] max-sm:w-[26rem]"
        style={{
          background:
            "repeating-conic-gradient(from 250deg at 50% 100%, rgba(255,255,255,0) 0deg 1.15deg, rgba(206,253,226,0.14) 1.5deg 2.2deg)",
          maskImage: "radial-gradient(ellipse 62% 100% at 50% 100%, #000 0%, transparent 74%)",
          WebkitMaskImage: "radial-gradient(ellipse 62% 100% at 50% 100%, #000 0%, transparent 74%)",
        }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 1.55 }}
      />

      {/* light wrapping the frame, outside the glass */}
      <motion.div
        className="absolute -right-[7rem] top-0 h-[30rem] w-[18rem] rounded-[50%] bg-[radial-gradient(ellipse_at_top,rgba(200,252,222,0.16),rgba(116,196,147,0.05)_44%,transparent_74%)] blur-[70px]"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 1.5 }}
      />
      <motion.div
        className="absolute -right-[3rem] top-0 h-[46rem] w-[8rem] bg-[linear-gradient(to_bottom,rgba(196,250,218,0.14),rgba(116,196,147,0.04)_45%,transparent_78%)] blur-[38px]"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 1.6 }}
      />

      {/* slow breathing halo around the impact */}
      {[
        { w: "24rem", h: "8rem", o: 0.22, delay: 0, dur: 9 },
        { w: "38rem", h: "12.5rem", o: 0.13, delay: 1.4, dur: 11 },
        { w: "54rem", h: "17rem", o: 0.07, delay: 2.8, dur: 13 },
      ].map((ring) => (
        <motion.div
          key={ring.w}
          className="absolute left-[98%] top-0 rounded-[50%] border"
          style={{
            width: ring.w,
            height: ring.h,
            marginLeft: `calc(${ring.w} / -2)`,
            marginTop: `calc(${ring.h} / -2)`,
            borderColor: `rgba(190, 250, 214, ${ring.o})`,
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.82 }}
          animate={reduce ? { opacity: 0.12 } : { opacity: [0, 0.5, 0], scale: [0.82, 1.03, 1.1] }}
          transition={
            reduce
              ? undefined
              : { duration: ring.dur, delay: 1.8 + ring.delay, ease: "easeOut", repeat: Infinity, repeatDelay: 1.6 }
          }
        />
      ))}
    </div>
  );
}

/** The lit edge: only the window's top border and outer right rim. */
export function HeroBeamRim() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 select-none">
      <motion.div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 42%, rgba(200,252,222,0.14) 68%, rgba(214,253,230,0.42) 86%, rgba(245,255,250,0.92) 96%, rgba(224,255,236,0.4) 100%)",
        }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 0.95 }}
        transition={{ duration: 1.4, delay: 1.55 }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-px"
        style={{
          background:
            "linear-gradient(to bottom, rgba(240,255,246,0.75) 0%, rgba(200,252,222,0.28) 22%, transparent 58%)",
        }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 1.4, delay: 1.6 }}
      />
      <motion.div
        className="absolute -right-2 top-0 h-[5.5rem] w-[5.5rem] -translate-y-1/2 translate-x-1/2 rounded-[50%] blur-[22px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,255,250,0.4) 0%, rgba(206,253,226,0.16) 42%, rgba(206,253,226,0) 74%)",
        }}
        initial={reduce ? false : { opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 1.5, ease }}
      />
      {/* the light skidding left along the edge */}
      <motion.div
        className="absolute right-0 top-0 h-[1.6rem] w-[30rem] -translate-y-1/2 rounded-[50%] blur-[12px]"
        style={{
          background:
            "linear-gradient(to right, rgba(200,252,222,0) 0%, rgba(214,253,230,0.16) 48%, rgba(236,255,244,0.5) 82%, rgba(252,255,253,0.9) 100%)",
        }}
        initial={reduce ? false : { opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.4, delay: 1.55, ease }}
      />
      <motion.div
        className="absolute -right-1 top-0 h-[9rem] w-[9rem] -translate-y-1/2 translate-x-1/2 rounded-[50%] blur-[16px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.85) 0%, rgba(226,255,238,0.45) 26%, rgba(196,250,218,0.14) 52%, rgba(196,250,218,0) 76%)",
        }}
        initial={reduce ? false : { opacity: 0, scale: 0.25 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.5, ease }}
      />
    </div>
  );
}