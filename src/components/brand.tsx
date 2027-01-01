import Image from "next/image";

export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="ZENVAYR home">
      <Image src="/favicon.svg" width={36} height={36} alt="" priority />
      ZENVAYR
    </a>
  );
}

export function Spark() {
  return (
    <svg className="spark" viewBox="0 0 32 32" aria-hidden="true">
      {[0, 30, 60, 90, 120, 150].map((n) => (
        <path
          key={n}
          transform={`rotate(${n} 16 16)`}
          d="M16 0V32"
          stroke="currentColor"
          strokeWidth="3.4"
        />
      ))}
    </svg>
  );
}

/** Ask the contact form to preselect a service / prefill a message. */
export function prefillContact(service: string, message?: string) {
  window.dispatchEvent(
    new CustomEvent("zenvayr:prefill", { detail: { service, message } }),
  );
}
