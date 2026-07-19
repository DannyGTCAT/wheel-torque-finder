// Wheel nut / wheel bolt tightening torque reference data.
// Values are commonly published reference figures (Nm) for standard alloy/steel
// road wheels on the given model. Always confirm against the vehicle's own
// handbook or a manufacturer torque chart before use — variants, wheel type
// (steel vs alloy), and locking wheel nuts can change the correct figure.
//
// Fields: make, model, nm (torque in Newton-metres), socket (typical nut/bolt
// socket size), notes (optional caveat).

const TORQUE_DATA = [
  // Audi
  { make: "Audi", model: "A1", nm: 120, socket: "17mm" },
  { make: "Audi", model: "A3", nm: 120, socket: "17mm" },
  { make: "Audi", model: "A4", nm: 120, socket: "17mm" },
  { make: "Audi", model: "A5", nm: 120, socket: "17mm" },
  { make: "Audi", model: "A6", nm: 120, socket: "17mm" },
  { make: "Audi", model: "A7", nm: 120, socket: "17mm" },
  { make: "Audi", model: "A8", nm: 135, socket: "17mm" },
  { make: "Audi", model: "Q2", nm: 120, socket: "17mm" },
  { make: "Audi", model: "Q3", nm: 120, socket: "17mm" },
  { make: "Audi", model: "Q5", nm: 135, socket: "17mm" },
  { make: "Audi", model: "Q7", nm: 135, socket: "19mm" },
  { make: "Audi", model: "Q8", nm: 135, socket: "19mm" },
  { make: "Audi", model: "TT", nm: 120, socket: "17mm" },
  { make: "Audi", model: "e-tron", nm: 135, socket: "19mm" },

  // BMW
  { make: "BMW", model: "1 Series", nm: 120, socket: "17mm" },
  { make: "BMW", model: "2 Series", nm: 120, socket: "17mm" },
  { make: "BMW", model: "3 Series", nm: 120, socket: "17mm" },
  { make: "BMW", model: "4 Series", nm: 120, socket: "17mm" },
  { make: "BMW", model: "5 Series", nm: 140, socket: "17mm" },
  { make: "BMW", model: "7 Series", nm: 140, socket: "17mm" },
  { make: "BMW", model: "X1", nm: 140, socket: "17mm" },
  { make: "BMW", model: "X2", nm: 140, socket: "17mm" },
  { make: "BMW", model: "X3", nm: 140, socket: "17mm" },
  { make: "BMW", model: "X5", nm: 140, socket: "17mm" },
  { make: "BMW", model: "X6", nm: 140, socket: "17mm" },
  { make: "BMW", model: "i3", nm: 120, socket: "17mm" },
  { make: "BMW", model: "i4 / i5 / i7", nm: 140, socket: "17mm" },

  // Citroen
  { make: "Citroen", model: "C1", nm: 90, socket: "17mm" },
  { make: "Citroen", model: "C3", nm: 90, socket: "17mm" },
  { make: "Citroen", model: "C3 Aircross", nm: 100, socket: "19mm" },
  { make: "Citroen", model: "C4", nm: 100, socket: "17mm" },
  { make: "Citroen", model: "C4 Cactus", nm: 100, socket: "17mm" },
  { make: "Citroen", model: "C5 Aircross", nm: 100, socket: "19mm" },
  { make: "Citroen", model: "Berlingo", nm: 100, socket: "19mm" },

  // Dacia
  { make: "Dacia", model: "Sandero", nm: 100, socket: "19mm" },
  { make: "Dacia", model: "Duster", nm: 100, socket: "19mm" },
  { make: "Dacia", model: "Jogger", nm: 105, socket: "19mm" },

  // Fiat
  { make: "Fiat", model: "500", nm: 103, socket: "17mm" },
  { make: "Fiat", model: "500X", nm: 130, socket: "17mm" },
  { make: "Fiat", model: "Panda", nm: 103, socket: "17mm" },
  { make: "Fiat", model: "Punto", nm: 103, socket: "17mm" },
  { make: "Fiat", model: "Tipo", nm: 103, socket: "17mm" },

  // Ford
  { make: "Ford", model: "Ka+", nm: 103, socket: "17mm" },
  { make: "Ford", model: "Fiesta", nm: 110, socket: "17mm" },
  { make: "Ford", model: "Focus", nm: 110, socket: "17mm" },
  { make: "Ford", model: "Puma", nm: 110, socket: "17mm" },
  { make: "Ford", model: "Mondeo", nm: 130, socket: "19mm" },
  { make: "Ford", model: "EcoSport", nm: 110, socket: "17mm" },
  { make: "Ford", model: "Kuga", nm: 133, socket: "19mm" },
  { make: "Ford", model: "Edge", nm: 175, socket: "19mm" },
  { make: "Ford", model: "Galaxy", nm: 135, socket: "19mm" },
  { make: "Ford", model: "S-Max", nm: 135, socket: "19mm" },
  { make: "Ford", model: "Transit Custom", nm: 175, socket: "19mm", notes: "Commercial — check load-rated wheel spec" },
  { make: "Ford", model: "Ranger", nm: 175, socket: "19mm" },
  { make: "Ford", model: "Mustang Mach-E", nm: 175, socket: "19mm" },

  // Honda
  { make: "Honda", model: "Jazz", nm: 108, socket: "19mm" },
  { make: "Honda", model: "Civic", nm: 108, socket: "19mm" },
  { make: "Honda", model: "CR-V", nm: 108, socket: "19mm" },
  { make: "Honda", model: "HR-V", nm: 108, socket: "19mm" },
  { make: "Honda", model: "Accord", nm: 108, socket: "19mm" },

  // Hyundai
  { make: "Hyundai", model: "i10", nm: 88, socket: "19mm" },
  { make: "Hyundai", model: "i20", nm: 88, socket: "19mm" },
  { make: "Hyundai", model: "i30", nm: 113, socket: "19mm" },
  { make: "Hyundai", model: "Bayon", nm: 113, socket: "19mm" },
  { make: "Hyundai", model: "Kona", nm: 113, socket: "19mm" },
  { make: "Hyundai", model: "Tucson", nm: 113, socket: "19mm" },
  { make: "Hyundai", model: "Santa Fe", nm: 130, socket: "19mm" },
  { make: "Hyundai", model: "IONIQ 5", nm: 130, socket: "19mm" },

  // Isuzu
  { make: "Isuzu", model: "D-Max", nm: 120, socket: "21mm", notes: "Pre-2020 models often specify 118 Nm — check your handbook for the exact year" },
  { make: "Isuzu", model: "MU-X", nm: 120, socket: "21mm", notes: "Shares D-Max platform" },
  { make: "Isuzu", model: "Trooper", nm: 118, socket: "21mm" },
  { make: "Isuzu", model: "N-Series (NPR/NQR)", nm: 490, socket: "32-33mm", notes: "Commercial truck — heavy-duty studs, confirm against handbook for your exact model/axle" },

  // Jaguar
  { make: "Jaguar", model: "XE", nm: 140, socket: "17mm" },
  { make: "Jaguar", model: "XF", nm: 140, socket: "17mm" },
  { make: "Jaguar", model: "F-Pace", nm: 140, socket: "17mm" },
  { make: "Jaguar", model: "E-Pace", nm: 140, socket: "17mm" },
  { make: "Jaguar", model: "I-Pace", nm: 140, socket: "17mm" },

  // Kia
  { make: "Kia", model: "Picanto", nm: 88, socket: "19mm" },
  { make: "Kia", model: "Rio", nm: 88, socket: "19mm" },
  { make: "Kia", model: "Ceed", nm: 113, socket: "19mm" },
  { make: "Kia", model: "Stonic", nm: 113, socket: "19mm" },
  { make: "Kia", model: "Niro", nm: 113, socket: "19mm" },
  { make: "Kia", model: "Sportage", nm: 113, socket: "19mm" },
  { make: "Kia", model: "Sorento", nm: 130, socket: "19mm" },
  { make: "Kia", model: "EV6", nm: 130, socket: "19mm" },

  // Land Rover
  { make: "Land Rover", model: "Defender", nm: 140, socket: "19mm" },
  { make: "Land Rover", model: "Discovery", nm: 140, socket: "19mm" },
  { make: "Land Rover", model: "Discovery Sport", nm: 140, socket: "19mm" },
  { make: "Land Rover", model: "Range Rover", nm: 140, socket: "19mm" },
  { make: "Land Rover", model: "Range Rover Sport", nm: 140, socket: "19mm" },
  { make: "Land Rover", model: "Range Rover Evoque", nm: 140, socket: "19mm" },
  { make: "Land Rover", model: "Freelander", nm: 140, socket: "19mm" },

  // Mazda
  { make: "Mazda", model: "2", nm: 98, socket: "17mm" },
  { make: "Mazda", model: "3", nm: 98, socket: "17mm" },
  { make: "Mazda", model: "6", nm: 98, socket: "17mm" },
  { make: "Mazda", model: "CX-3", nm: 98, socket: "17mm" },
  { make: "Mazda", model: "CX-30", nm: 108, socket: "17mm" },
  { make: "Mazda", model: "CX-5", nm: 108, socket: "17mm" },
  { make: "Mazda", model: "MX-5", nm: 98, socket: "17mm" },

  // Mercedes-Benz
  { make: "Mercedes-Benz", model: "A-Class", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "B-Class", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "C-Class", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "E-Class", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "S-Class", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "GLA", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "GLB", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "GLC", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "GLE", nm: 130, socket: "17mm" },
  { make: "Mercedes-Benz", model: "Sprinter", nm: 180, socket: "22mm", notes: "Commercial — check load-rated wheel spec" },
  { make: "Mercedes-Benz", model: "Vito", nm: 130, socket: "19mm" },
  { make: "Mercedes-Benz", model: "EQA / EQB", nm: 130, socket: "17mm" },

  // MINI
  { make: "MINI", model: "Hatch (3-door)", nm: 100, socket: "17mm" },
  { make: "MINI", model: "Clubman", nm: 100, socket: "17mm" },
  { make: "MINI", model: "Countryman", nm: 140, socket: "17mm" },

  // Mitsubishi
  { make: "Mitsubishi", model: "Space Star", nm: 100, socket: "21mm" },
  { make: "Mitsubishi", model: "ASX", nm: 108, socket: "21mm" },
  { make: "Mitsubishi", model: "Eclipse Cross", nm: 108, socket: "21mm" },
  { make: "Mitsubishi", model: "Outlander", nm: 120, socket: "21mm" },
  { make: "Mitsubishi", model: "L200", nm: 108, socket: "21mm" },

  // Nissan
  { make: "Nissan", model: "Micra", nm: 100, socket: "19mm" },
  { make: "Nissan", model: "Note", nm: 100, socket: "19mm" },
  { make: "Nissan", model: "Juke", nm: 100, socket: "19mm" },
  { make: "Nissan", model: "Qashqai", nm: 113, socket: "19mm" },
  { make: "Nissan", model: "X-Trail", nm: 113, socket: "19mm" },
  { make: "Nissan", model: "Leaf", nm: 113, socket: "19mm" },
  { make: "Nissan", model: "Navara", nm: 130, socket: "19mm" },

  // Peugeot
  { make: "Peugeot", model: "108", nm: 90, socket: "17mm" },
  { make: "Peugeot", model: "208", nm: 90, socket: "17mm" },
  { make: "Peugeot", model: "2008", nm: 100, socket: "19mm" },
  { make: "Peugeot", model: "308", nm: 100, socket: "17mm" },
  { make: "Peugeot", model: "3008", nm: 110, socket: "19mm" },
  { make: "Peugeot", model: "5008", nm: 110, socket: "19mm" },
  { make: "Peugeot", model: "Partner", nm: 100, socket: "19mm" },

  // Renault
  { make: "Renault", model: "Clio", nm: 100, socket: "19mm" },
  { make: "Renault", model: "Captur", nm: 105, socket: "19mm" },
  { make: "Renault", model: "Megane", nm: 105, socket: "19mm" },
  { make: "Renault", model: "Kadjar", nm: 105, socket: "19mm" },
  { make: "Renault", model: "Scenic", nm: 105, socket: "19mm" },
  { make: "Renault", model: "Zoe", nm: 105, socket: "19mm" },
  { make: "Renault", model: "Kangoo", nm: 105, socket: "19mm" },

  // SEAT
  { make: "SEAT", model: "Ibiza", nm: 120, socket: "17mm" },
  { make: "SEAT", model: "Arona", nm: 120, socket: "17mm" },
  { make: "SEAT", model: "Leon", nm: 120, socket: "17mm" },
  { make: "SEAT", model: "Ateca", nm: 120, socket: "17mm" },
  { make: "SEAT", model: "Tarraco", nm: 120, socket: "17mm" },

  // Skoda
  { make: "Skoda", model: "Fabia", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Scala", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Octavia", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Superb", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Kamiq", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Karoq", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Kodiaq", nm: 120, socket: "17mm" },
  { make: "Skoda", model: "Enyaq", nm: 120, socket: "17mm" },

  // Subaru
  { make: "Subaru", model: "Impreza", nm: 120, socket: "17mm" },
  { make: "Subaru", model: "XV", nm: 120, socket: "17mm" },
  { make: "Subaru", model: "Forester", nm: 120, socket: "17mm" },
  { make: "Subaru", model: "Outback", nm: 120, socket: "17mm" },

  // Suzuki
  { make: "Suzuki", model: "Swift", nm: 90, socket: "19mm" },
  { make: "Suzuki", model: "Ignis", nm: 90, socket: "19mm" },
  { make: "Suzuki", model: "Vitara", nm: 110, socket: "19mm" },
  { make: "Suzuki", model: "S-Cross", nm: 110, socket: "19mm" },
  { make: "Suzuki", model: "Jimny", nm: 90, socket: "19mm" },

  // Tesla
  { make: "Tesla", model: "Model 3", nm: 129, socket: "21mm", notes: "Torque varies by wheel — verify against Tesla's own spec for the fitted wheel" },
  { make: "Tesla", model: "Model Y", nm: 129, socket: "21mm", notes: "Torque varies by wheel — verify against Tesla's own spec for the fitted wheel" },
  { make: "Tesla", model: "Model S", nm: 175, socket: "21mm", notes: "Torque varies by wheel — verify against Tesla's own spec for the fitted wheel" },
  { make: "Tesla", model: "Model X", nm: 175, socket: "21mm", notes: "Torque varies by wheel — verify against Tesla's own spec for the fitted wheel" },

  // Toyota
  { make: "Toyota", model: "Aygo", nm: 103, socket: "21mm" },
  { make: "Toyota", model: "Yaris", nm: 103, socket: "21mm" },
  { make: "Toyota", model: "Corolla", nm: 103, socket: "21mm" },
  { make: "Toyota", model: "C-HR", nm: 103, socket: "21mm" },
  { make: "Toyota", model: "Prius", nm: 103, socket: "21mm" },
  { make: "Toyota", model: "RAV4", nm: 118, socket: "21mm" },
  { make: "Toyota", model: "Land Cruiser", nm: 113, socket: "21mm" },
  { make: "Toyota", model: "Hilux", nm: 113, socket: "21mm" },

  // Vauxhall / Opel
  { make: "Vauxhall", model: "Corsa", nm: 110, socket: "19mm" },
  { make: "Vauxhall", model: "Astra", nm: 110, socket: "19mm" },
  { make: "Vauxhall", model: "Insignia", nm: 140, socket: "19mm" },
  { make: "Vauxhall", model: "Mokka", nm: 110, socket: "19mm" },
  { make: "Vauxhall", model: "Crossland", nm: 110, socket: "19mm" },
  { make: "Vauxhall", model: "Grandland", nm: 110, socket: "19mm" },
  { make: "Vauxhall", model: "Vivaro", nm: 140, socket: "19mm" },

  // Volkswagen
  { make: "Volkswagen", model: "up!", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "Polo", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "Golf", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "T-Roc", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "T-Cross", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "Tiguan", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "Touareg", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "Passat", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "Transporter (T6/T6.1)", nm: 140, socket: "19mm" },
  { make: "Volkswagen", model: "ID.3", nm: 120, socket: "17mm" },
  { make: "Volkswagen", model: "ID.4", nm: 120, socket: "17mm" },

  // Volvo
  { make: "Volvo", model: "V40", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "S60", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "V60", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "S90", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "V90", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "XC40", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "XC60", nm: 140, socket: "17mm" },
  { make: "Volvo", model: "XC90", nm: 140, socket: "17mm" },
];
