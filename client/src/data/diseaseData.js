const diseaseData = {
  fever: {
    medicines: [
      { name: "Paracetamol (Crocin)", type: "OTC", rating: 5, note: "First-line treatment for fever and mild pain" },
      { name: "Ibuprofen (Brufen)",   type: "OTC", rating: 4, note: "Anti-inflammatory, reduces fever faster" },
      { name: "Aspirin",             type: "OTC", rating: 3, note: "Not for children under 16" },
    ],
    best: "Paracetamol (Crocin)",
    warning: "If fever exceeds 104°F or persists more than 3 days, see a doctor immediately.",
  },
  diabetes: {
    medicines: [
      { name: "Metformin (Glycomet)",  type: "Rx", rating: 5, note: "First-line oral antidiabetic" },
      { name: "Glipizide (Glynase)",   type: "Rx", rating: 4, note: "Stimulates insulin release" },
      { name: "Insulin (Huminsulin)", type: "Rx", rating: 5, note: "For Type 1 and advanced Type 2" },
    ],
    best: "Metformin (Glycomet)",
    warning: "All diabetic medications require prescription and regular monitoring.",
  },
  hypertension: {
    medicines: [
      { name: "Amlodipine (Amlokind)", type: "Rx", rating: 5, note: "Calcium channel blocker, once daily" },
      { name: "Losartan (Losar)",      type: "Rx", rating: 4, note: "ARB, kidney-protective" },
      { name: "Atenolol (Tenormin)",   type: "Rx", rating: 4, note: "Beta-blocker, reduces heart rate" },
    ],
    best: "Amlodipine (Amlokind)",
    warning: "Never stop BP medication abruptly. Always under doctor supervision.",
  },
  cold: {
    medicines: [
      { name: "Cetirizine (Zyrtec)",      type: "OTC", rating: 5, note: "Antihistamine for runny nose & sneezing" },
      { name: "Pseudoephedrine (Sudafed)",type: "OTC", rating: 4, note: "Nasal decongestant" },
      { name: "Dextromethorphan (Alex)",  type: "OTC", rating: 4, note: "Cough suppressant" },
    ],
    best: "Cetirizine (Zyrtec)",
    warning: "Symptoms lasting more than 10 days may indicate bacterial infection.",
  },
  headache: {
    medicines: [
      { name: "Paracetamol (Crocin)",  type: "OTC", rating: 5, note: "Safe for tension headache" },
      { name: "Ibuprofen (Brufen)",    type: "OTC", rating: 4, note: "Better for migraine" },
      { name: "Sumatriptan (Suminat)", type: "Rx",  rating: 5, note: "Specific for migraine attacks" },
    ],
    best: "Paracetamol for tension / Sumatriptan for migraine",
    warning: "Sudden severe 'thunderclap' headache requires emergency care.",
  },
  acidity: {
    medicines: [
      { name: "Omeprazole (Omez)",   type: "OTC/Rx", rating: 5, note: "Proton pump inhibitor, very effective" },
      { name: "Ranitidine (Zinetac)",type: "OTC",    rating: 4, note: "H2 blocker" },
      { name: "Antacid (Gelusil)",   type: "OTC",    rating: 3, note: "Immediate but short-term relief" },
    ],
    best: "Omeprazole (Omez)",
    warning: "Chronic acidity may indicate GERD or ulcers. See a gastroenterologist.",
  },
  infection: {
    medicines: [
      { name: "Amoxicillin (Mox)",       type: "Rx", rating: 5, note: "Broad-spectrum antibiotic" },
      { name: "Azithromycin (Azithral)", type: "Rx", rating: 4, note: "Respiratory & skin infections" },
      { name: "Ciprofloxacin (Ciprobid)",type: "Rx", rating: 4, note: "UTI and GI infections" },
    ],
    best: "Amoxicillin (Mox) is most common; depends on infection site",
    warning: "Never self-prescribe antibiotics. Misuse causes antibiotic resistance.",
  },
};

export default diseaseData;
