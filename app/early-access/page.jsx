"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CloudSky from "../components/ui/CloudSky";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbw2WHXxxMLKMPfD18RYGm6AwhSyhas2C1PS2llCSoyMgxHh1iMIEJaCnjbOSymlurOANA/exec";
// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbznMqFg66zIk-EVhe7MdKYaa910xzHzO4AtNXg_HNgHN5s3D06U9K9oQBjgFN54JRaWPg/exec";

const BG_IMAGES = ["/this one.jpg"];
const BG_INTERVAL_MS = 5000;
export default function CloudyDayLanding() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    product: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const [bgIndex, setBgIndex] = useState(0);

  const intervalRef = useRef(null);

  useEffect(() => {
    // Guard against React 18 Strict Mode's dev-only double-invoke
    // (mount -> cleanup -> mount) ever leaving two timers running.
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BG_IMAGES.length);
    }, BG_INTERVAL_MS);

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      setStatus("error");
      return;
    }
    console.log(JSON.stringify(form));
    setStatus("sending");
    try {
      // no-cors + text/plain avoids the CORS preflight Apps Script can't answer.
      await fetch(SCRIPT_URL, {
        method: "POST",
        // mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        // body: JSON.stringify(form),
        body: `Name=${e.target.name.value}&Phone=${e.target.phone.value}&Email=${e.target.email.value}&Message=${e.target.message.value}&Product=${e.target.product.value}`,
      });
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "", product: "" });
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div
      className="relative min-h-screen w-full bg-black bg-cover bg-center flex items-start font-raleway"
      //   style={{ backgroundImage: "url('/bg.png')", backgroundSize: "cover" }} // replace with your hero image
    >
      <div className="absolute z-10 inset-0 bg-linear-to-b from-black/10 to-black/30 overflow-hidden">
        <CloudSky />
        {/* {BG_IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              i === bgIndex ? "opacity-50" : "opacity-0"
            }`}
          />
        ))} */}
      </div>

      <div className="relative z-10 w-full max-w-360 mx-auto px-6 py-14 md:px-12 md:py-16 flex flex-col justify-between min-h-svh">
        <img
          src="/logo.svg"
          alt="Cloudy Day Logo"
          className="w-auto h-32 mb-12"
        />

        <div className="flex flex-col justify-between items-center lg:items-end lg:mb-40 mb-10 h-full gap-12 bg-blue-300/0">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3.5 rounded-lg backdrop-blur-sm bg-black/10 px-5 py-3 w-fit min-w-80"
          >
            <p className="mb-1.5 text-2xl font-light">
              Be the first ones to know when we launch
            </p>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              autoComplete="off"
              className="bg-transparent border-0 border-b border-white/30 text-[#36445B] text-[15px] py-2 px-1 outline-none placeholder:text-[#36445B]/70 focus:border-white"
            />
            <div className="relative flex items-center border-b border-white/30 focus-within:border-white">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                autoComplete="off"
                className="bg-transparent border-0 text-[#36445B] text-[15px] py-2 px-1 outline-none placeholder:text-[#36445B]/70 flex-1 min-w-0"
              />
              {/* <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    email: prev.email.endsWith("@gmail.com")
                      ? prev.email
                      : prev.email + "@gmail.com",
                  }))
                }
                className="text-[13px] text-[#36445B]/60 hover:text-[#36445B] shrink-0 pr-1 cursor-pointer whitespace-nowrap"
              >
                @gmail.com
              </button> */}
            </div>

            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              autoComplete="off"
              className="bg-transparent border-0 border-b border-white/30 text-[#36445B] text-[15px] py-2 px-1 outline-none placeholder:text-[#36445B]/70 focus:border-white"
            />

            <fieldset className="flex flex-col gap-2 border-0 p-0 m-0">
              <legend className="text-[15px] text-[#36445B]/70 mb-1.5 px-1">
                Product interested in
              </legend>
              <div className="flex gap-2 px-1">
                {["Hybrid", "Mineral", "Both"].map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name="product"
                      value={option}
                      checked={form.product === option}
                      onChange={handleChange}
                      className="peer sr-only"
                    />
                    <span className="block rounded border border-white/30 px-3 py-1.5 text-[13px] text-[#36445B]/70 transition-all duration-300 ease-out hover:border-white peer-checked:border-white peer-checked:bg-white/40 peer-checked:text-[#36445B] peer-focus-visible:ring-2 peer-focus-visible:ring-white/60">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <input
              type="text"
              name="message"
              placeholder="Drop a message to try our samples (optional)"
              value={form.message}
              rows={3}
              onChange={handleChange}
              autoComplete="off"
              className="bg-transparent border-0 border-b border-white/30 text-[#36445B] text-[15px] py-2 px-1 outline-none placeholder:text-[#36445B]/70 focus:border-white col-span-2"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 rounded bg-white/40 px-4 py-2.5 text-sm font-semibold text-[#36445B] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:bg-white/70 hover:text-black transition-all duration-300 ease-out"
            >
              {status === "sending" ? "Sending..." : "Submit"}
            </button>

            {status === "success" && (
              <p className="text-[13px] text-green-300">
                You&apos;re on the list.
              </p>
            )}
            {status === "error" && (
              <p className="text-[13px] text-red-300">
                Please fill in your name and email.
              </p>
            )}
          </form>
          <div className="flex flex-col h-full justify-between items-center gap-4 lg:items-end max-w-2xl">
            <Link
              href="https://www.instagram.com/cloudyday.in"
              target="_blank"
              className=""
            >
              Follow us on{" "}
              <span className="font-bold scale-105 underline-offset-2 underline">
                Instagram
              </span>{" "}
              {/* @cloudyday.in */}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

{
  /* <div className="flex flex-col h-full justify-between items-center gap-4 lg:items-end max-w-2xl">
            <Link
              href="https://www.instagram.com/cloudyday.in?igsi=MTJ6czFvdzJyNHJyaw=="
              target="_blank"
              className=""
            >
              <img
                src="/instagram-logo.jpg"
                alt=""
                className="w-60 h-60 object-cover rounded-2xl"
              />
            </Link>
          </div> */
}
