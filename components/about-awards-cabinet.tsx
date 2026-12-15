"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./awards.module.css";

type Award = {
  id: string;
  title: string;
  label: string;
  issuer: "Cisco Networking Academy" | "AWS Academy" | "Red Hat Academy";
  issued: string;
  credly: string;
};

const awards: Award[] = [
  {
    id: "cisco-ethical-hacker", label: "Ethical Hacker", title: "Ethical Hacker",
    issuer: "Cisco Networking Academy", issued: "11 Jan 2026", credly: "1644bf3f-d7ee-482c-b061-e3ef31fb2d39",
  },
  {
    id: "red-hat-system-administration-ii", label: "Linux · RH134", title: "Red Hat System Administration II",
    issuer: "Red Hat Academy", issued: "17 Dec 2025", credly: "13d751a7-70bc-49cb-8135-e70255563963",
  },
  {
    id: "aws-cloud-architecting", label: "AWS Cloud", title: "AWS Cloud Architecting",
    issuer: "AWS Academy", issued: "9 Oct 2025", credly: "c1b216aa-2e43-478c-b6c3-f08bfdf8c144",
  },
  {
    id: "red-hat-openshift-administration-i", label: "OpenShift · DO180", title: "OpenShift Administration I",
    issuer: "Red Hat Academy", issued: "25 Sep 2025", credly: "266961dd-59fb-40e4-bd27-b7bbdf92d57d",
  },
  {
    id: "red-hat-system-administration-i", label: "Linux · RH124", title: "Red Hat System Administration I",
    issuer: "Red Hat Academy", issued: "29 Aug 2025", credly: "346257c2-bf18-49f0-a7ad-64335f9a1de8",
  },
  {
    id: "red-hat-openshift-development-i", label: "Containers · DO188", title: "OpenShift Development I",
    issuer: "Red Hat Academy", issued: "27 Aug 2025", credly: "8a555181-c0b1-43bd-9187-0c3527e0a8b9",
  },
  {
    id: "cisco-cyberops-associate", label: "CyberOps", title: "CyberOps Associate",
    issuer: "Cisco Networking Academy", issued: "10 May 2025", credly: "db7ac99e-d9d7-418d-ad85-f55b7d9e8f65",
  },
  {
    id: "cisco-ccna-ensa", label: "CCNA · ENSA", title: "CCNA: Enterprise Networking, Security and Automation",
    issuer: "Cisco Networking Academy", issued: "8 May 2025", credly: "1c8efd18-3ca1-48cb-9506-947a1dc5748f",
  },
  {
    id: "cisco-ccna-srwe", label: "CCNA · SRWE", title: "CCNA: Switching, Routing and Wireless Essentials",
    issuer: "Cisco Networking Academy", issued: "24 Nov 2024", credly: "ca4a8ea9-fa09-4b8b-a1fc-00f632c9c75f",
  },
];

function Badge({ award }: { award: Award }) {
  return (
    <Image
      alt=""
      width={240}
      height={240}
      loading="eager"
      draggable={false}
      src={"/certifications/badges/" + award.id + ".png"}
    />
  );
}

function Spotlight({ award }: { award: Award }) {
  return (
    <div className={styles.exhibit}>
      <div className={styles.pedestal} aria-hidden="true">
        <Badge award={award} />
      </div>
      <div className={styles.info}>
        <p>{award.issuer}</p>
        <h3>{award.title}</h3>
        <p className={styles.issued}>
          {award.issuer === "Red Hat Academy" ? "Attendance" : "Course completion"}
          <span aria-hidden="true"> · </span>
          {award.issued}
        </p>
      </div>
      <div className={styles.links}>
        <a href={"/certifications/certificates/" + award.id + ".pdf"} target="_blank" rel="noopener noreferrer"
          aria-label={"Open certificate (PDF) for " + award.title}>
          <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 1h8l4 4v12H2zM9 1v5h5M5 10h6M5 13h4" />
          </svg>
          Certificate (PDF)
        </a>
        <a href={"https://www.credly.com/badges/" + award.credly} target="_blank" rel="noopener noreferrer"
          aria-label={"Verify on Credly – " + award.title}>
          Verify on Credly <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

export function AwardsCabinet() {
  const [selected, setSelected] = useState(awards[0]);
  return (
    <section className={styles.cabinet} tabIndex={0} aria-labelledby="awards-cabinet-title">
      <div className={styles.room}>
        <header className={styles.header}>
          <h2 id="awards-cabinet-title">Awards Cabinet</h2>
          <p>Choose a badge to view the original certificate.</p>
        </header>
        <div className={styles.collection} role="group" aria-label="Course certificates">
          {Array.from({ length: Math.ceil(awards.length / 3) }, (_, row) => (
            <div className={styles.shelf} key={row}>
              {awards.slice(row * 3, row * 3 + 3).map(award => (
                <button key={award.id} type="button" aria-pressed={award === selected}
                  aria-controls="certificate-detail" title={award.title}
                  onClick={event => {
                    setSelected(award);
                    if (event.detail) requestAnimationFrame(() =>
                      document.getElementById("certificate-detail")?.scrollIntoView({ block: "nearest" }));
                  }}>
                  <Badge award={award} />
                  <span>{award.label}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div id="certificate-detail" className={styles.spotlight} aria-live="polite" aria-atomic="true">
          {awards.map(award => (
            <div key={award.id} hidden={award !== selected}>
              <Spotlight award={award} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
