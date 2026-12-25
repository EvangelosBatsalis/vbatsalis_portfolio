export type MscMaterial = {
  title: string;
  description: string;
  type: "Course" | "Exam prep" | "Exercise";
  file: string;
};

export type MscCourse = {
  id: string;
  title: string;
  titleEn: string;
  materials: MscMaterial[];
};

// To add a page: drop the HTML in public/msc/ and add an entry here.
export const mscCourses: MscCourse[] = [
  {
    id: "database-security",
    title: "Ασφάλεια Συστημάτων Βάσεων Δεδομένων",
    titleEn: "Database Systems Security",
    materials: [
      {
        title: "Ολοκληρωμένο Διδακτικό Μάθημα",
        description:
          "Όλη η θεωρία του μαθήματος σε 11 ενότητες, με quiz και παρακολούθηση προόδου.",
        type: "Course",
        file: "Olokliromeno_Didaktiko_Mathima.html",
      },
      {
        title: "SOS Εξετάσεων & Μεθοδολογία",
        description:
          "Λυμένα ενδεικτικά θέματα, στρατηγική επίλυσης, cheat sheet και πρόβα 90 λεπτών.",
        type: "Exam prep",
        file: "SOS_Exetaseon_Methodologia.html",
      },
    ],
  },
  {
    id: "cryptography",
    title: "Κρυπτογραφία",
    titleEn: "Cryptography",
    materials: [
      {
        title: "Διαδραστικό Μάθημα · Διαλέξεις 1–7 + Βίντεο",
        description:
          "42 ενότητες με επιλεγμένα βίντεο, quiz και παρακολούθηση προόδου.",
        type: "Course",
        file: "kryptografia_didaktiko_mathima_1-7_epilegmena_video.html",
      },
      {
        title: "SOS Εξετάσεων & Μεθοδολογία · Διαλέξεις 1–7",
        description:
          "Μεθοδολογία, ασκήσεις βήμα-βήμα και ερωτήσεις αυτοελέγχου.",
        type: "Exam prep",
        file: "kryptografia_mathima_sos_exetaseon_dialexeis_1-7.html",
      },
      {
        title: "Ζήτημα 1 · Z₄₂ και Z₄₂*",
        description: "Αναλυτικά λυμένη άσκηση θεωρίας αριθμών από το μηδέν.",
        type: "Exercise",
        file: "kryptografia_zitima1_Z42_analytiko.html",
      },
    ],
  },
];
