import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Flower2, Heart, MapPin, X } from "lucide-react";
import { useRef } from "react";
import FallingHearts from "./FallingHearts";
import MusicPlayer, { type MusicPlayerRef } from "./MusicPlayer";
import { guestService } from "../services/guest.service";
import WishForm from "../components/WishForm";
import WishList from "../components/WishList";
const ASSETS = {
  background: "/images/bg-landing.jpg",
  couple: "/images/an.png",
  envelope: "/images/thiep.png",
  flowerLeft: "/images/hoa-1.png",
  flowerRight: "/images/hoa-2.png",
  hand: "/images/tay.png",
  an: "/images/an.png",
  cuoi5: "/images/cuoi-5.jpg",
  cuoi6: "/images/cuoi-6.jpg",
  cuoi7: "/images/cuoi-7.jpg",
  cuoi8: "/images/cuoi-8.jpg",
  cuoi9: "/images/cuoi-9.jpg",
  cuoi10: "/images/cuoi-10.jpg",
  cuoi11: "/images/cuoi-11.jpg",
};

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const sparklePositions = [
  { top: "12%", left: "17%", delay: 0, size: 13 },
  { top: "25%", right: "12%", delay: 0.7, size: 10 },
  { top: "45%", left: "5%", delay: 1.2, size: 9 },
  { top: "55%", right: "7%", delay: 0.4, size: 14 },
  { top: "75%", left: "20%", delay: 1.6, size: 10 },
  { top: "80%", right: "22%", delay: 0.9, size: 12 },
  { top: "8%", right: "35%", delay: 1.4, size: 8 },
  { top: "35%", left: "45%", delay: 0.5, size: 8 },
];

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 mt-12 max-w-2xl text-center">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#a58b6b]">
        {eyebrow}
      </p>
      <h2 className="font-serif text-2xl font-medium leading-tight text-[#40372f] md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#82786e]">
          {subtitle}
        </p>
      )}
      <div className="mt-6 flex items-center justify-center gap-3 text-[#b49b7b]">
        <span className="h-px w-12 bg-[#cdbda8]" />
        <Flower2 size={17} />
        <span className="h-px w-12 bg-[#cdbda8]" />
      </div>
    </Reveal>
  );
}

function Countdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const diff = Math.max(
    0,
    new Date("2026-12-19T10:30:00+07:00").getTime() - now,
  );

  const values = [
    ["Ngày", Math.floor(diff / 86400000)],
    ["Giờ", Math.floor((diff / 3600000) % 24)],
    ["Phút", Math.floor((diff / 60000) % 60)],
    ["Giây", Math.floor((diff / 1000) % 60)],
  ] as const;

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-6">
      {values.map(([label, value]) => (
        <div
          key={label}
          className="border-r border-[#d8cbbb] text-center last:border-0"
        >
          {/* Countdown Number */}
          <div className="font-display text-4xl font-normal tabular-nums text-[#5b4b3b] sm:text-6xl">
            {String(value).padStart(2, "0")}
          </div>

          {/* Label */}
          <div className="mt-2 font-body text-[9px] font-medium uppercase tracking-[0.25em] text-[#968575] sm:text-[10px]">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
function FontNew2({
  string,
  className,
  classNameText,
}: {
  string: string;
  className?: string;
  classNameText?: string;
}) {
  return (
    <div
      className={`relative flex flex-col items-center text-center ${className || ""}`}
    >
      <h2
        className={`font-wedding-script -mt-1 ${classNameText || "text-6xl sm:text-8xl"}`}
      >
        {string}
      </h2>
    </div>
  );
}
/** Cover composition: one viewport tall, all decorative assets are layered independently. */
function EnvelopeCover({
  guestName,
  onStartMusic,
  onOpen,
}: {
  guestName: string;
  onStartMusic?: () => void;
  onOpen: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const [showHearts, setShowHearts] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [pullCard, setPullCard] = useState(false);
  const soundRef = useRef<HTMLAudioElement>(null);

  const heartItems = useMemo(
    () =>
      Array.from({ length: 35 }, (_, index) => {
        const angle = (index / 35) * Math.PI * 2;
        const distance = 100 + Math.random() * 100;

        return {
          x: Math.cos(angle) * distance,
          y: -Math.abs(Math.sin(angle) * distance) - 50 - Math.random() * 130,
          rotate: Math.random() * 70 - 35,
          delay: Math.random() * 0.35,
          size: 13 + Math.random() * 17,
        };
      }),
    [],
  );

  const handleOpen = async () => {
    if (isOpening) return;

    setIsOpening(true);
    setShowHearts(true);

    // Gọi ngay trong cú chạm đầu tiên của người dùng
    onStartMusic?.();

    if (soundRef.current) {
      soundRef.current.currentTime = 0;
      try {
        await soundRef.current.play();
      } catch (error) {
        console.log("Không thể phát sound effect:", error);
      }
    }

    window.setTimeout(() => {
      onOpen();
    }, 750);
  };

  return (
    <motion.main
      key="cover"
      initial={{ y: 0 }}
      animate={isOpening ? { y: "-110%" } : { y: 0 }}
      transition={{
        duration: reduceMotion ? 0.1 : 4.35,
        ease: [0.76, 0, 0.24, 1],
      }}
      exit={{ opacity: 0, scale: 1.025, filter: "blur(5px)" }}
      className="relative isolate flex h-[100dvh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-[#333a2d] px-3"
    >
      <audio ref={soundRef} src="/sounds/sound2.wav" preload="auto" />
      <div className="absolute inset-0 -z-20 flex items-center justify-center">
        <img
          src={ASSETS.background}
          alt=""
          className="h-full w-full max-w-[420px] object-cover object-center brightness-[57%]"
        />
        <div className="absolute inset-0 bg-[#172016]/25" />
      </div>

      <div className="relative flex h-full w-full max-w-[630px] flex-col items-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9 }}
          className="
    absolute
    left-3 right-3
    top-[8%]
    z-10
    flex
    flex-col
    items-center
    text-center
    text-white
  "
        >
          <p className="font-serif text-[clamp(19px,2.1vw,34px)] font-normal tracking-[0.015em] drop-shadow-md">
            TRÂN TRỌNG KÍNH MỜI
          </p>

          <p
            className="
    mt-4
    mx-auto
    w-full
    max-w-[320px]
    px-3
    font-['Great_Vibes']
    text-[32px]
    lg:text-[32px]
    leading-[1.35]
    tracking-[1px]
    break-words
    whitespace-normal
    text-center
    drop-shadow-md
  "
          >
            {guestName}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 45, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.45,
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
  absolute
  left-[8%]
  top-[42%]
  z-10
  w-[84%]
  sm:top-[40%]
"
        >
          <motion.button
            type="button"
            disabled={isOpening}
            onClick={handleOpen}
            aria-label="Chạm vào phong bì để mở thiệp cưới"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.97 }}
            animate={
              pullCard
                ? {
                    y: "-115vh",
                    scale: 1.12,
                    rotate: -4,
                    opacity: 0,
                  }
                : {
                    y: 0,
                    scale: 1,
                    rotate: 0,
                    opacity: 1,
                  }
            }
            transition={{
              duration: 1.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex w-full cursor-pointer items-center justify-center border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {/* PHONG BÌ */}
            <motion.img
              src={ASSETS.envelope}
              alt="Phong bì thiệp cưới"
              className="block h-auto max-h-[43dvh] w-[70%] object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.22)]"
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* ẢNH AN - NẰM DƯỚI HAND */}
            <motion.img
              src={ASSETS.couple}
              alt=""
              className="pointer-events-none absolute left-[44%] top-[55%] z-10 w-[12%] object-contain drop-shadow-md"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            />

            {/* HAND - NẰM TRÊN ẢNH AN */}
            <motion.img
              src={ASSETS.hand}
              alt=""
              className="pointer-events-none absolute left-[47%] top-[64%] z-20 w-[17%] drop-shadow-md"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -7, 0], scale: [1, 1.06, 1] }
              }
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.button>
          {showHearts &&
            !reduceMotion &&
            heartItems.map((heart, index) => (
              <motion.span
                key={index}
                className="pointer-events-none absolute left-1/2 top-[65%] z-[50] select-none"
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.2, 1.3, 1, 0.5],
                  x: heart.x,
                  y: heart.y,
                  rotate: heart.rotate,
                }}
                transition={{
                  duration: 1.3,
                  delay: heart.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  fontSize: heart.size,
                  color: index % 3 === 0 ? "#D8C69D" : "#FFF0E5",
                  textShadow: "0 2px 8px rgba(0,0,0,0.2)",
                }}
              >
                ♥
              </motion.span>
            ))}
        </motion.div>

        <motion.img
          src={ASSETS.flowerLeft}
          alt=""
          className="pointer-events-none absolute left-[14%] top-[31%] z-20 w-[31%] max-w-[130px] object-contain drop-shadow-lg"
          initial={reduceMotion ? false : { opacity: 0, x: -25, rotate: -8 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        />
        <motion.img
          src={ASSETS.flowerRight}
          alt=""
          className="pointer-events-none absolute bottom-[18%] right-[6%] sm:right-[14%] z-20 w-[34%] max-w-[130px] object-contain drop-shadow-lg"
          initial={reduceMotion ? false : { opacity: 0, x: 25, rotate: 8 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
        />
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="absolute bottom-[8%] z-10 font-serif text-[clamp(30px,5.5vw,23px)] tracking-[0.08em] text-white drop-shadow-md"
        >
          20.12.2026
        </motion.p>
        {/* <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="absolute bottom-[2%] z-10 font-serif text-[clamp(30px,5.5vw,23px)] tracking-[0.08em] text-white drop-shadow-md"
        >
          20.12.2026
        </motion.p> */}
      </div>
    </motion.main>
  );
}

function SaveTheDateSection() {
  return (
    <section className="relative mx-auto min-h-[780px] w-full max-w-[420px] overflow-hidden bg-[#F7F5EF]">
      {/* BACKGROUND */}
      <img
        src="/images/bg-anh.png"
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* ENVELOPE COMPOSITION */}
      <div className="absolute left-1/2 top-[5%] w-[96%] -translate-x-1/2">
        <div className="relative aspect-[538/561] w-full">
          {/* LAYER 1: PHONG BÌ PHÍA SAU */}
          <img
            src="/images/thiep-2.png"
            alt="Wedding envelope"
            className="absolute inset-0 z-0 h-full w-full object-contain pointer-events-none"
          />

          {/* LAYER 2: GƯƠNG */}
          <motion.img
            src="/images/guong.png"
            alt="Wedding mirror"
            initial={{ opacity: 0, y: 25, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
    absolute
    left-[04%]
    top-[-5%]
    z-10
    h-full
    w-full
    object-contain
    pointer-events-none
    drop-shadow-[0_8px_10px_rgba(0,0,0,0.3)]
  "
          />

          {/* LAYER 3: NỘI DUNG TRONG GƯƠNG */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              left-[54%]
              top-[14%]
              z-20
              w-[48%]
              -translate-x-1/2
              text-center
            "
          >
            <p className="font-serif text-[12px] tracking-[0.28em] text-[#78845B]">
              SAVE THE DATE
            </p>

            <p className="mt-2 font-serif text-[18px] tracking-[0.12em] text-[#46563A]">
              20 | 12 | 2026
            </p>

            <div className="mt-8 space-y-1 font-serif text-[clamp(22px,6vw,29px)] italic leading-tight text-[#46563A]">
              {FontNew2({ string: "Bùi Tuyến", classNameText: "!text-[38px]" })}
              <div className="mx-auto mt-3 h-px w-10 bg-[#B8A477]" />
              {FontNew2({ string: "Thu Diệu", classNameText: "!text-[38px]" })}
            </div>
          </motion.div>

          {/* LAYER 4: ẢNH CƯỚI THỨ NHẤT */}
          {/* ẢNH PHÍA TRÊN */}
          <motion.div
            initial={{ opacity: 0, x: -25, rotate: -12 }}
            animate={{ opacity: 1, x: 0, rotate: -7 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
                absolute
                left-[10%]
                top-[25%]
                z-30
                w-[20%]
                bg-white
                p-[4px]
                pb-[8px]
                shadow-lg
              "
          >
            <img
              src="/images/cuoi-3.jpg"
              alt="Wedding photo 1"
              className="aspect-[3/4] w-full object-cover"
            />
          </motion.div>

          {/* ẢNH PHÍA DƯỚI */}
          <motion.div
            initial={{ opacity: 0, x: -25, rotate: -12 }}
            animate={{ opacity: 1, x: 0, rotate: -7 }}
            transition={{
              duration: 0.9,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
                absolute
                left-[16%]
                top-[45%]
                z-30
                w-[22%]
                bg-white
                p-[4px]
                pb-[8px]
                shadow-lg
              "
          >
            <img
              src="/images/cuoi-2.jpg"
              alt="Wedding photo 2"
              className="aspect-[3/4] w-full object-cover"
            />
          </motion.div>

          {/* LAYER 6: MẶT TRƯỚC PHONG BÌ
              CHE PHẦN DƯỚI GƯƠNG VÀ ẢNH CƯỚI */}
          <img
            src="/images/thiep-3.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 z-30 top-[23%] left-[5%] h-full w-[90%] object-contain pointer-events-none drop-shadow-[0_8px_4px_rgba(0,0,0,0.3)]"
          />

          {/* LAYER 7: HOA GÓC TRÊN TRÁI */}
          <motion.img
            src="/images/hoa-1.png"
            alt=""
            initial={{ opacity: 0, x: -20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.7,
            }}
            className="
              absolute
              left-[2%]
              top-[5%]
              z-29
              w-[25%]
              object-contain
              pointer-events-none
            "
          />

          {/* LAYER 8: HOA GÓC DƯỚI PHẢI */}
          <motion.img
            src="/images/an.png"
            alt=""
            initial={{ opacity: 0, x: 20, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.9,
            }}
            className="
              absolute
              bottom-[24%]
              left-[46%]
              z-40
              w-[12%]
              object-contain
              pointer-events-none
            "
          />
          {/* LAYER 8: HOA GÓC DƯỚI PHẢI */}
          <motion.img
            src="/images/hoa-2.png"
            alt=""
            initial={{ opacity: 0, x: 20, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.9,
            }}
            className="
              absolute
              bottom-[-40%]
              right-[-4%]
              z-40
              w-[30%]
              object-contain
              pointer-events-none
            "
          />
        </div>
      </div>

      {/* COUNTDOWN */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          delay: 1,
        }}
        className="absolute bottom-[5%] left-0 z-50 w-full px-5 text-center"
      >
        <p className="mb-4 font-serif text-xl tracking-wider text-[#46563A]">
          BEGINS IN...
        </p>

        <Countdown />
      </motion.div>
    </section>
  );
}

function InvitationCardSection() {
  return (
    <section
      id="invitation-card"
      className="relative w-full overflow-hidden bg-[#F8F7F1]  text-center"
    >
      <div className="relative mx-auto max-w-[420px] overflow-hidden px-4 shadow-sm">
        {/* Background toàn bộ thiệp */}
        <img
          src="/images/bg-1.png"
          alt=""
          className="absolute inset-0 h-full w-full object-fill"
        />

        {/* Họa tiết Section 1 ở phía trên */}
        <img
          src="/images/section-1.png"
          alt=""
          className="absolute pointer-events-none z-[1] left-0 mx-auto w-full top-0 object-contain"
        />
        {/* Nội dung thiệp */}
        <div className="relative z-10 mt-16 mb-10">
          {/* Họa tiết nền */}

          {/* Thông tin gia đình */}
          <Reveal>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 grid grid-cols-2 gap-6 font-serif text-[#59633D]"
            >
              <div className="text-right">
                <h3 className="mb-2 text-[13px] font-semibold">NHÀ TRAI</h3>
                <p className="flex justify-end text-[12px] leading-6">
                  Bùi Văn Tuyên
                  <br />
                  Bùi Thị Khuê
                </p>
              </div>

              <div className="text-left">
                <h3 className="mb-2 text-[13px] font-semibold">NHÀ GÁI</h3>
                <p className="flex justify-start text-[12px] leading-6">
                  Phạm Văn Thu
                  <br />
                  Nguyễn Thị Thu
                </p>
              </div>
            </motion.div>
          </Reveal>
          {/* Lời mời */}
          <Reveal>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 mt-8 font-serif text-[12px] uppercase leading-5 tracking-wide text-[#59633D]"
            >
              Trân trọng kính mời tới dự
              <br />
              lễ cưới của gia đình chúng tôi
            </motion.div>
          </Reveal>
          {/* Tên cô dâu chú rể */}
          <Reveal>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 mt-8 text-[#59633D]"
            >
              {FontNew2({ string: "Bùi Tuyến", classNameText: "!text-[58px]" })}

              <p className="font-wedding-script text-[38px] leading-none">&</p>

              {FontNew2({ string: "Thu Diệu", classNameText: "!text-[58px]" })}
            </motion.div>
          </Reveal>
          {/* Khung thông tin tiệc */}
          <Reveal>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mt-12 w-full"
            >
              {/* Ảnh gương */}
              <img
                src="/images/guong.png"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-fill"
              />
              {/* Họa tiết Section 1 ở phía trên */}
              <img
                src="/images/hoa-2.png"
                alt=""
                className="absolute pointer-events-none z-[1] mx-auto w-[26%] top-0  right-0 object-contain"
              />
              {/* Nội dung nằm trên ảnh */}
              <div className="relative z-10 px-10 pb-14 pt-24 text-center font-serif text-[#59633D]">
                {/* Tiêu đề tiệc */}
                <h3 className="font-wedding-script text-[30px] leading-tight">
                  Bữa tiệc thân mật
                </h3>

                <p className="font-wedding-script text-[28px]">nhà gái</p>

                {/* Thời gian */}
                <div className="mt-8 text-[12px] uppercase leading-5">
                  Được tổ chức vào lúc
                  <br />
                  18:00, THỨ BẢY
                </div>

                {/* Ngày tháng */}
                <div className="my-4 flex items-center justify-center gap-3">
                  <div className="flex-1 border-t border-[#78845B]" />

                  <p className="text-[11px] uppercase">Tháng 12</p>

                  <p className="text-5xl font-light">19</p>

                  <p className="text-[11px] uppercase">Năm 2026</p>

                  <div className="flex-1 border-t border-[#78845B]" />
                </div>

                <p className="text-[11px] italic text-[#78845B]">
                  (Tức ngày 11 tháng 11 năm Bính Ngọ)
                </p>

                {/* Địa điểm */}
                <div className="mt-7">
                  <h4 className="text-[14px] font-semibold">TƯ GIA NHÀ GÁI</h4>

                  <p className="mt-1 text-[12px] leading-5">
                    Yên Định - Hải Hậu,
                    <br />
                    TP.Ninh Bình
                  </p>

                  <motion.a
                    href="https://maps.app.goo.gl/gBBfzkKDCxkA5eYp6?g_st=ic"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex flex-col items-center"
                    animate={{ y: [0, -5, 0] }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                      y: {
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    <div className="relative flex items-center justify-center">
                      <MapPin
                        size={32}
                        stroke="#59633D"
                        fill="#59633D"
                        strokeWidth={1.8}
                      />

                      <div className="absolute top-[8px] h-[9px] w-[9px] rounded-full bg-white" />
                    </div>

                    <p className="mt-2 font-serif text-[12px] font-semibold tracking-wider text-[#59633D]">
                      CHỈ ĐƯỜNG
                    </p>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </Reveal>
          {/* Khung thông tin tiệc */}
          <Reveal>
            <div className="relative mt-12 w-full">
              {/* Ảnh gương */}
              <img
                src="/images/guong.png"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-fill"
              />

              {/* Nội dung nằm trên ảnh */}
              <div className="relative z-10 px-10 pb-14 pt-24 text-center font-serif text-[#59633D]">
                {/* Tiêu đề tiệc */}
                <h3 className="font-wedding-script text-[30px] leading-tight">
                  Lễ thành hôn
                </h3>

                <p className="font-wedding-script text-[28px]">nhà trai</p>

                {/* Thời gian */}
                <div className="mt-8 text-[12px] uppercase leading-5">
                  Được tổ chức vào lúc
                  <br />
                  10:30, Chủ Nhật
                </div>

                {/* Ngày tháng */}
                <div className="my-4 flex items-center justify-center gap-3">
                  <div className="flex-1 border-t border-[#78845B]" />

                  <p className="text-[11px] uppercase">Tháng 12</p>

                  <p className="text-5xl font-light">20</p>

                  <p className="text-[11px] uppercase">Năm 2026</p>

                  <div className="flex-1 border-t border-[#78845B]" />
                </div>

                <p className="text-[11px] italic text-[#78845B]">
                  (Tức ngày 12 tháng 11 năm Bính Ngọ)
                </p>

                {/* Địa điểm */}
                <div className="mt-7">
                  <h4 className="text-[14px] font-semibold">TƯ GIA NHÀ TRAI</h4>

                  <p className="mt-1 text-[12px] leading-5">
                    175 Phố Cuối - Xã Gia Lộc,
                    <br />
                    TP.Hải Phòng
                  </p>

                  <motion.a
                    href="https://redirect.zalo.me/v3/verifyv2/pc?token=OcBnnTfmLmjc2_30t1PLP606xgtP5LLdP0Rkf38&continue=https%3A%2F%2Fmaps.app.goo.gl%2F9tWxuv5JG8kqvWUw7%3Fg_st%3Diz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex flex-col items-center"
                    animate={{ y: [0, -5, 0] }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                      y: {
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    <div className="relative flex items-center justify-center">
                      <MapPin
                        size={32}
                        stroke="#59633D"
                        fill="#59633D"
                        strokeWidth={1.8}
                      />

                      <div className="absolute top-[8px] h-[9px] w-[9px] rounded-full bg-white" />
                    </div>

                    <p className="mt-2 font-serif text-[12px] font-semibold tracking-wider text-[#59633D]">
                      CHỈ ĐƯỜNG
                    </p>
                  </motion.a>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="relative z-10 mt-8 text-[#59633D]">
              {FontNew2({
                string: "Hân hạnh được đón tiếp!",
                classNameText: "!text-[38px]",
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TimelineSection() {
  const events = [
    {
      time: "7:00",
      title: "ĐÓN KHÁCH",
      image: "/images/camera.png",
      imageSide: "left",
      textSide: "right",
    },
    {
      time: "10:30",
      title: "LỄ THÀNH HÔN",
      image: "/images/ring.png",
      imageSide: "right",
      textSide: "left",
    },
  ];

  return (
    <section className="relative isolate w-full overflow-hidden px-5 py-12 text-center text-[#806F63]">
      {/* Khung nội dung */}
      <img
        src="/images/bg-1.png"
        alt=""
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-fill"
      />
      <img
        src="/images/section-2.png"
        alt=""
        className="pointer-events-none top-[-10%] right-[-20%] absolute h-[50%]  -z-10 rotate-15 object-contain"
      />
      <img
        src="/images/section-2.png"
        alt=""
        className="pointer-events-none bottom-[-10%] left-[-40%] absolute h-[50%]  -z-10 rotate-15 object-contain"
      />

      <div className="relative mx-auto max-w-[420px]">
        {/* Tiêu đề */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-10 text-center font-wedding-script text-[58px] leading-none text-[#59633D]"
        >
          Timeline
        </motion.h2>

        {/* Đường timeline */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="absolute left-1/2 top-[105px] h-[190px] w-[2px] origin-top -translate-x-1/2 bg-[#59633D]"
        />

        {/* Các sự kiện */}
        <div className="relative flex flex-col gap-10">
          {events.map((event, index) => (
            <motion.div
              key={event.time}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.8,
                delay: index * 0.25,
              }}
              className="relative grid min-h-[85px] grid-cols-[1fr_32px_1fr] items-center"
            >
              {/* Hình minh họa bên trái */}
              <div
                className={`flex items-center ${
                  event.imageSide === "left" ? "justify-end" : "invisible"
                }`}
              >
                {event.imageSide === "left" && (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-[68px] w-[82px] object-contain"
                  />
                )}
              </div>

              {/* Ngọc trai ở giữa */}
              <div className="relative z-10 flex items-center justify-center">
                <motion.img
                  src="/images/ngoctrai.png"
                  alt=""
                  animate={{
                    scale: [1, 1.12, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                  className="h-[18px] w-[18px] rounded-full object-contain drop-shadow-md"
                />
              </div>

              {/* Nội dung hoặc hình bên phải */}
              <div
                className={`flex items-center ${
                  event.textSide === "right"
                    ? "justify-start pl-2"
                    : "justify-start"
                }`}
              >
                {event.textSide === "right" ? (
                  <div className="text-left">
                    <p className="font-serif text-[15px] font-bold">
                      {event.time}
                    </p>
                    <p className="font-serif text-[13px]">{event.title}</p>
                  </div>
                ) : (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-[75px] w-[90px] object-contain"
                  />
                )}
              </div>

              {/* Nội dung bên trái cho sự kiện thứ hai */}
              {event.textSide === "left" && (
                <div className="absolute left-0 top-1/2 w-[calc(50%-20px)] -translate-y-1/2 text-right">
                  <p className="font-serif text-[15px] font-bold">
                    {event.time}
                  </p>
                  <p className="font-serif text-[13px]">{event.title}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        <WeddingCalendarSection />
      </div>
    </section>
  );
}

function WeddingGiftSection() {
  const [isOpen, setIsOpen] = useState(false);

  const giftAccounts = [
    {
      role: "Cô Dâu",
      name: "PHAM THI THU DIEU",
      bank: "TECHCOMBANK",
      account: "1093 4915 7690 15",
      image: "/images/qr2.png",
    },
  ];

  return (
    <section className="relative  overflow-hidden px-5 py-12 text-center text-[#806F63]">
      <img
        src="/images/bg-1.png"
        alt=""
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-fill"
      />
      <img
        src="/images/section-1.png"
        alt=""
        className="absolute pointer-events-none z-[1] mx-auto left-0 top-0 object-contain"
      />
      {/* Lớp phủ nhẹ để nội dung dễ nhìn */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#F8F4EE]/20" />
      {/* Tiêu đề */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-serif text-xl font-semibold tracking-wide"
      >
        HỘP QUÀ MỪNG
      </motion.h2>

      <motion.button
        type="button"
        aria-label="Mở hộp quà mừng"
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative mx-auto flex h-[340px] w-full max-w-[360px] items-center justify-center"
      >
        {/* Hiệu ứng sao lấp lánh */}
        {sparklePositions.map((star, index) => (
          <motion.span
            key={index}
            className="pointer-events-none absolute z-20 text-[#B8A477]"
            style={{
              top: star.top,
              left: star.left,
              right: star.right,
              fontSize: star.size,
            }}
            animate={{
              opacity: [0.15, 1, 0.2],
              scale: [0.5, 1.3, 0.5],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: 2 + (index % 3) * 0.5,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ✦
          </motion.span>
        ))}

        {/* Sao nhỏ dạng chấm sáng */}
        {[...Array(6)].map((_, index) => (
          <motion.span
            key={`dot-${index}`}
            className="pointer-events-none absolute z-20 h-1 w-1 rounded-full bg-[#D8C69D]"
            style={{
              top: `${18 + index * 11}%`,
              left: index % 2 === 0 ? "12%" : "85%",
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.8, 0.5],
            }}
            transition={{
              duration: 1.8,
              delay: index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Phong bì bên phải */}
        <motion.img
          src="/images/mungcuoi-2.webp"
          alt="Phong bì quà mừng"
          draggable={false}
          animate={{
            rotate: [8, 10, 8],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[9%] top-[17%] z-0 h-[245px] w-[155px] object-contain drop-shadow-xl"
        />

        {/* Phong bì bên trái */}
        <motion.img
          src="/images/mungcuoi-1.webp"
          alt="Phong bì quà mừng"
          draggable={false}
          animate={{
            rotate: [-8, -10, -8],
            y: [0, -7, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[9%] top-[8%] z-10 h-[270px] w-[170px] object-contain drop-shadow-xl"
        />

        {/* Nhắc nhấn mở */}
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-1 z-30 text-[12px] tracking-wide text-[#59633D]"
        >
          Nhấn để mở
        </motion.p>
      </motion.button>

      {/* Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#3D332D]/45 px-4 py-6 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Hộp quà mừng"
              initial={{ opacity: 0, scale: 0.85, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[480px] overflow-hidden rounded-[20px] border border-[#E7D9C9] bg-[#FBF6F0] shadow-2xl"
            >
              {/* Header */}
              <div className="relative flex items-center justify-center bg-[#35432D] px-12 py-5 text-[#FBF6F0]">
                <h3 className="font-serif text-lg font-semibold tracking-wide">
                  HỘP QUÀ MỪNG
                </h3>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Đóng hộp quà"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[#F8EEE5] transition hover:rotate-90 hover:opacity-70"
                >
                  <X size={22} />
                </button>
              </div>

              {/* QR tài khoản */}
              <div className="px-3 py-7 sm:gap-8 sm:px-8">
                {giftAccounts.map((account) => (
                  <div
                    key={account.role}
                    className="flex min-w-0 flex-col items-center"
                  >
                    <p className="mb-5 text-center text-[12px] leading-5 text-[#806F63] sm:text-[14px]">
                      {account.role} - {account.name}
                    </p>

                    {/* Ảnh QR */}
                    <div className="w-full max-w-[360px] rounded-xl border border-[#E9DED2] bg-white p-2 shadow-md sm:p-3">
                      <img
                        src={account.image}
                        alt={`QR ${account.role}`}
                        className="aspect-square w-full object-contain"
                      />
                    </div>

                    {/* Thông tin */}
                    <div className="mt-3 text-center">
                      <p className="text-[12px] text-[#9B897C]">
                        {account.bank}
                      </p>

                      <p className="mt-1 text-[12px] text-[#9B897C]">
                        {account.account}
                      </p>

                      <p className="mt-1 break-words text-[12px] font-semibold text-[#806F63]">
                        {account.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function WeddingCalendarSection() {
  const weekdays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  // Tháng 12/2026 bắt đầu vào thứ Ba.
  // Thứ Hai = 0, Chủ Nhật = 6.
  const firstDayOffset = 1;
  const totalDays = 31;

  const days = [
    ...Array(firstDayOffset).fill(null),
    ...Array.from({ length: totalDays }, (_, index) => index + 1),
  ];

  return (
    <section className="relative w-full overflow-hidden px-5 py-12">
      <div className="relative mx-auto max-w-[370px]">
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="overflow-hidden rounded-xl border border-[#B8A477]/40 bg-[#FBF9F4]/80 shadow-sm"
        >
          {/* Tiêu đề tháng */}
          <div className="border-b border-[#B8A477]/30 py-3 text-center">
            <h2 className="font-serif text-[21px] font-bold tracking-wide text-[#9B8058]">
              Tháng 12 / 2026
            </h2>
          </div>

          {/* Thứ trong tuần */}
          <div className="grid grid-cols-7 border-b border-[#9B8058]">
            {weekdays.map((day) => (
              <div
                key={day}
                className="py-2 text-center font-serif text-[11px] text-[#B09A78]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Ngày trong tháng */}
          <div className="grid grid-cols-7 px-1 py-2">
            {days.map((day, index) => (
              <div
                key={day ?? `empty-${index}`}
                className="flex h-[35px] items-center justify-center"
              >
                {day !== null &&
                  (day === 19 || day === 20 ? (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.6,
                        delay: day === 19 ? 0.3 : 0.5,
                        type: "spring",
                        stiffness: 180,
                      }}
                      className="relative flex h-[29px] w-[29px] items-center justify-center"
                    >
                      <Heart
                        size={29}
                        fill="#9B8058"
                        stroke="#9B8058"
                        strokeWidth={1}
                      />
                      <span className="absolute top-[6px] font-serif text-[11px] font-bold text-white">
                        {day}
                      </span>
                    </motion.div>
                  ) : (
                    <span className="font-serif text-[12px] text-[#927B5D]">
                      {day}
                    </span>
                  ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InvitationContent({ guestName }: { guestName: string | undefined }) {
  const [wishRefreshKey, setWishRefreshKey] = useState(0);

  const photos = [
    { id: 1, label: "Our beginning", position: "object-center" },
    { id: 2, label: "Together", position: "object-[center_35%]" },
    { id: 3, label: "Forever", position: "object-[center_65%]" },
    { id: 4, label: "Beautiful moments", position: "object-center" },
    { id: 5, label: "You & Me", position: "object-[center_25%]" },
    { id: 6, label: "Our happiness", position: "object-center" },
  ];

  return (
    <motion.main
      key="invitation"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto min-h-screen w-full max-w-[420px] overflow-hidden  font-sans text-[#46563A] shadow-2xl"
    >
      <SaveTheDateSection />
      <section id="invitation" className="relative w-full overflow-hidden">
        {/* Background */}
        <img src="/images/cuoi-1.jpg" alt="" className="block h-auto w-full" />

        {/* Text */}
        <div className="absolute top-[12%] left-0 z-10 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="uppercase tracking-[0.4em] text-white"
          >
            <span className="text-[30px]">WE ARE</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="uppercase tracking-[0.4em] text-white"
          >
            <span className="text-[30px]">GETTING MARRIED</span>
          </motion.div>
        </div>
      </section>
      <InvitationCardSection />
      <section id="invitation" className="relative w-full overflow-hidden">
        {/* Background */}
        <Reveal>
          <img
            src="/images/cuoi-4.jpg"
            alt=""
            className="block h-auto w-full"
          />
        </Reveal>
      </section>

      <TimelineSection />
      {/* =========================================
          03. OUR STORY
      ========================================= */}
      <section className="bg-[#46563A] px-6 py-20 text-[#F2EDE0]">
        <Reveal>
          <div className="relative mx-auto max-w-[300px]">
            <div className="absolute -inset-3 rotate-3 border border-[#B8A477]/60" />
            <img
              src={ASSETS.cuoi5}
              alt="Ảnh cưới "
              className="relative aspect-[4/5] w-full object-cover shadow-2xl"
            />

            <div className="absolute -bottom-5 -right-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8C69D] bg-[#46563A]">
              <Heart size={24} className="text-[#D8C69D]" />
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16 text-center">
          <p className="text-[9px] uppercase tracking-[0.4em] text-[#D8C69D]">
            Our story
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight">
            Một hành trình,
            <br />
            <span className="italic text-[#D8C69D]">một tình yêu.</span>
          </h2>

          <div className="mx-auto my-7 h-px w-14 bg-[#B8A477]" />

          <p className="text-sm leading-8 text-[#E3E3D2]/85">
            Từ những lần gặp gỡ giản dị, chúng mình dần nhận ra đối phương chính
            là người muốn đồng hành trên chặng đường dài phía trước. Hôm nay,
            chúng mình hạnh phúc khi được chia sẻ khoảnh khắc đặc biệt này cùng
            những người thân yêu.
          </p>

          <p className="mt-8 font-serif text-2xl italic text-[#D8C69D]">
            “And so our adventure begins.”
          </p>
        </Reveal>
      </section>

      {/* =========================================

      {/* =========================================
          05. WEDDING ALBUM
      ========================================= */}
      <section className="relative isolate overflow-hidden  px-5 pt-24">
        <img
          src="/images/bg-1.png"
          alt=""
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-fill"
        />
        <div className="pointer-events-none absolute -right-20 top-20 h-48 w-48 rounded-full bg-[#78845B]/10 blur-3xl" />
        <img
          src="/images/section-1.png"
          alt=""
          className="absolute pointer-events-none z-[1] left-0 mx-auto w-full top-0 object-contain"
        />
        <img
          src="/images/section-2.png"
          alt=""
          className="pointer-events-none top-[300px] right-[10%] absolute h-[50%] w-[120%]  -z-10 rotate-15 object-contain"
        />
        <SectionTitle
          eyebrow="Our memories"
          title="The Wedding Album"
          subtitle="Những khoảnh khắc nhỏ bé lưu giữ hành trình yêu thương của chúng mình."
        />

        {/* ẢNH 01 - KHUNG LỚN */}
        <Reveal>
          <div className="relative mx-auto mb-14 max-w-[310px]">
            <div className="rotate-[-2deg] border-[9px] border-white bg-white p-2 shadow-xl">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.5 }}
                src={ASSETS.cuoi6}
                alt="Wedding memory 1"
                className="h-[390px] w-full object-cover"
              />
            </div>

            <p className="mt-5 text-center font-serif text-lg italic text-[#46563A]">
              Forever starts with you
            </p>
          </div>
        </Reveal>

        {/* ẢNH 02 + 03 - POLAROID */}
        <div className="mb-20 grid grid-cols-2 items-center gap-5 px-1">
          {photos.slice(0, 2).map((photo, index) => (
            <Reveal key={photo.id}>
              <div
                className={`bg-white p-2 pb-6 shadow-lg ${
                  index === 0 ? "-rotate-[5deg]" : "translate-y-7 rotate-[5deg]"
                }`}
              >
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  src={index === 0 ? ASSETS.cuoi7 : ASSETS.cuoi8}
                  alt={photo.label}
                  className={`h-44 w-full object-cover ${photo.position}`}
                />
                <p className="mt-3 text-center font-serif text-xs italic text-[#46563A]">
                  {photo.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <img
          src="/images/section-2.png"
          alt=""
          className="pointer-events-none top-[600px] left-[10%] rotate-100  absolute h-[50%] w-[120%]  -z-10  object-contain"
        />
        <img
          src="/images/section-2.png"
          alt=""
          className="pointer-events-none top-[1100px] right-[-20%] rotate-30  absolute h-[50%] w-[120%]  -z-10  object-contain"
        />
        {/* ẢNH 04 - KHUNG VÒM */}
        <Reveal>
          <div className="mx-auto mb-16 w-[78%]">
            <div className="overflow-hidden rounded-t-[180px] border-[5px] border-[#B8A477] bg-[#F2EDE0] p-2 shadow-xl">
              <img
                src={ASSETS.cuoi9}
                alt="Wedding portrait"
                className="h-[330px] w-full rounded-t-[170px] object-cover"
              />
            </div>

            <p className="mt-5 text-center font-serif text-xl italic text-[#46563A]">
              You & Me
            </p>
          </div>
        </Reveal>

        {/* ẢNH 05 - FILM STRIP */}
        <Reveal>
          <div className="overflow-hidden rounded-md bg-[#35432D] p-4  shadow-xl">
            <p className="mb-4 text-center text-[9px] tracking-[0.4em] text-[#D8C69D]">
              OUR LITTLE MOMENTS
            </p>

            <div className="overflow-hidden">
              <motion.div
                className="flex w-max gap-3"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 22,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "loop",
                }}
              >
                {[...photos.slice(0, 4), ...photos.slice(0, 4)].map(
                  (photo, index) => (
                    <div
                      key={`${photo.id}-${index}`}
                      className="w-[220px] shrink-0"
                    >
                      <div className="border-2 border-dashed border-[#D8C69D]/40 p-1">
                        <img
                          src={`/images/cuoi-${photo.id + 8}.jpg`}
                          alt={photo.label}
                          className="h-40 w-full object-cover"
                        />
                      </div>
                    </div>
                  ),
                )}
              </motion.div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* =========================================
          07. WEDDING GIFT
      ========================================= */}
      <WeddingGiftSection />
      {/* =========================================
          08. RSVP
      ========================================= */}
      <WishList refreshKey={wishRefreshKey} />
      <WishForm
        guestName={guestName}
        onWishSent={() => setWishRefreshKey((prev) => prev + 1)}
      />

      {/* =========================================
          09. FOOTER
      ========================================= */}
      <footer className="relative overflow-hidden bg-[#303D2B] px-5 py-20 text-center text-[#F2EDE0]">
        <div className="pointer-events-none absolute inset-3 border border-[#B8A477]/30" />

        <Reveal>
          <p className="text-[9px] uppercase tracking-[0.4em] text-[#D8C69D]">
            Thank you for being with us
          </p>

          <h2 className="mt-7 font-serif text-4xl leading-tight">
            <span className="flex items-center justify-center gap-2">
              {FontNew2({ string: "Bùi Tuyến", classNameText: "!text-[38px]" })}
              <span className="mx-2 italic text-[#D8C69D]">&</span>
              {FontNew2({ string: "Thu Diệu", classNameText: "!text-[38px]" })}
            </span>
          </h2>

          <div className="mx-auto my-7 flex items-center justify-center gap-3 text-[#D8C69D]">
            <span className="h-px w-10 bg-[#B8A477]" />
            <Heart size={17} />
            <span className="h-px w-10 bg-[#B8A477]" />
          </div>

          <p className="text-[10px] tracking-[0.3em] text-[#D8C69D]">
            20 · 12 · 2026
          </p>

          <p className="mt-8 font-serif text-lg italic text-[#E3E3D2]">
            With love, Bùi Tuyến & Thu Diệu
          </p>
        </Reveal>
      </footer>

      {/* MUSIC BUTTON */}
      {/* <button
        type="button"
        onClick={() => setMusicOn(!musicOn)}
        className="absolute bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#B8A477] bg-[#46563A] text-[#F2EDE0] shadow-xl transition hover:scale-105"
        aria-label="Bật tắt nhạc"
      >
        {musicOn ? <Pause size={17} /> : <Music2 size={17} />}
      </button> */}
    </motion.main>
  );
}

export default function InvitationPage() {
  const { guestSlug } = useParams();

  const guestName = guestSlug ? decodeURIComponent(guestSlug) : "Bạn";

  const [opened, setOpened] = useState(false);
  const musicRef = useRef<MusicPlayerRef>(null);

  return (
    <div className="relative min-h-screen bg-[#46563A]">
      <AnimatePresence mode="sync">
        {!opened ? (
          <EnvelopeCover
            key="cover"
            guestName={guestName}
            onStartMusic={() => musicRef.current?.play()}
            onOpen={() => setOpened(true)}
          />
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative min-h-screen bg-[#F8F7F1]"
          >
            <FallingHearts />
            <InvitationContent guestName={guestName} />
          </motion.div>
        )}
      </AnimatePresence>

      <MusicPlayer ref={musicRef} audioUrl="/sounds/soundBg.mp3" />
    </div>
  );
}
