/* =====================================================================
   THE TEXTS OF THE FRACTIONS
   This is the only file that changes when texts are added.

   GROUPS: the headings on the list page, in order.
   FRACTIONS: one entry per fraction, in the order they appear in the list.
     id     short name used in the link (letters, numbers, hyphens only)
     group  which heading it sits under (0 = first group)
     en     English title
     ar     Arabic title   (leave "" until the Arabic arrives)
     lines  the text, one entry per verse:
              { en: "English verse", ar: "Arabic verse" }
            When the Arabic is added later, fill each ar beside its English verse.
            A verse with no ar shows English only.
     r: 1   add to a verse that is a congregation response (shown in blue)
   ===================================================================== */

window.GROUPS = [
  { en: "Standard (throughout the year)", ar: "القسمة السنوية" }
];

window.FRACTIONS = [
  {
    id: "standard-basilian",
    group: 0,
    en: "Standard Basilian Fraction: O Master, Lord our God...",
    ar: "صلاة القسمة: أيها السيدُ الربُّ...",
    sample: true,
    lines: [
      { en: "O Master, Lord our God, the Great, the Eternal, who is wondrous in glory;",
        ar: "أيها السيدُ الربُّ، إلهُنا العظيمُ الأبديُ، والمتَعَجَّبُ مِنهُ بالمجدِ." },
      { en: "who keeps His covenant and His mercy to those who love Him with all their heart;",
        ar: "حافظُ عهدِهِ ورحمتِهِ للذينَ يحبُّونَه بكلِّ قلبِهِم." },
      { en: "who has given to us redemption of sins through His only-begotten Son, Jesus Christ our Lord, the life of everyone,",
        ar: "الذي أعطانا الخلاصَ من خطايانا، بابنِهِ الوحيدِ يسوعَ المسيحِ ربِّنا حياةِ كلِّ أحدٍ." }
    ]
  }
];
