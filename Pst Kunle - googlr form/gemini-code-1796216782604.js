function createOniyeyeForm() {
  var form = FormApp.create("ONIYEYE RESIDENT'S ASSOCIATION - UNIT 4");
  form.setDescription("COMMUNITY ENUMERATION AND PHYSICAL DEVELOPMENT QUESTIONNAIRE.\n\nInstruction: All information is confidential. This survey is being carried out by Oniyeye Resident's Association, Unit 4 for the assessment of our community and development strategy. Thanks for your cooperation. (Golden city concept)");
  
  // Validation rules
  var wholeNumValidation = FormApp.createTextValidation()
      .requireWholeNumber()
      .requireNumberGreaterThanOrEqualTo(0)
      .setHelpText("Please enter a valid whole number (0 or greater).")
      .build();

  // ==========================================
  // SECTION 1: RESPONDENT INFORMATION
  // ==========================================
  form.addSectionHeaderItem().setTitle("SECTION 1: RESPONDENT INFORMATION");
  
  form.addTextItem().setTitle("1. Name of Respondent (Optional)");
  
  form.addTextItem()
      .setTitle("2. Age")
      .setValidation(wholeNumValidation);
  
  form.addMultipleChoiceItem()
      .setTitle("3. Sex")
      .setChoiceValues(["Male", "Female"])
      .setRequired(true);
      
  form.addMultipleChoiceItem()
      .setTitle("4. How long have you lived in Oniyeye?")
      .setChoiceValues(["Less than 1 year", "1-5 years", "Above 5 years"])
      .setRequired(true);
      
  form.addMultipleChoiceItem()
      .setTitle("5. Are you an owner or tenant?")
      .setChoiceValues(["Owner", "Tenant"])
      .setRequired(true);
      
  form.addTextItem().setTitle("6. Name of operator (if commercial)");
  form.addTextItem().setTitle("7. Street Name").setRequired(true);
  form.addTextItem().setTitle("8. Block/Plot No");
  form.addTextItem().setTitle("9. House Number").setRequired(true);

  // ==========================================
  // SECTION 2: HOUSEHOLD ENUMERATION
  // ==========================================
  form.addPageBreakItem().setTitle("SECTION 2: HOUSEHOLD ENUMERATION");
  
  form.addMultipleChoiceItem()
      .setTitle("10. Building uses")
      .setChoiceValues(["Residential", "Commercial", "Mixed use"])
      .setRequired(true);
  
  form.addTextItem().setTitle("11. How many people live in your household? (Total)").setValidation(wholeNumValidation).setRequired(true);
  form.addTextItem().setTitle("12. Male (Count)").setValidation(wholeNumValidation);
  form.addTextItem().setTitle("13. Female (Count)").setValidation(wholeNumValidation);
  form.addTextItem().setTitle("14. Children below 18 years").setValidation(wholeNumValidation);
  form.addTextItem().setTitle("15. Elderly (60 years and above)").setValidation(wholeNumValidation);

  // ==========================================
  // SECTION 3: HOUSING AND COMMUNITY DEVELOPMENT
  // ==========================================
  form.addPageBreakItem().setTitle("SECTION 3: HOUSING AND COMMUNITY DEVELOPMENT");
  
  form.addMultipleChoiceItem()
      .setTitle("16. Building types")
      .setChoiceValues(["Bungalow", "Flat", "Duplex"]);
      
  form.addMultipleChoiceItem()
      .setTitle("17. Household/Family Unit")
      .setChoiceValues(["1", "2", "3", "4+"]);
      
  form.addMultipleChoiceItem()
      .setTitle("18. Building Height")
      .setChoiceValues(["Bungalow", "1 storey", "2-3 storey"]);
      
  form.addMultipleChoiceItem()
      .setTitle("19. Accessibility: Types of Road")
      .setChoiceValues(["Main road", "Access Road", "Close"]);
      
  form.addMultipleChoiceItem()
      .setTitle("20. Condition of Road")
      .setChoiceValues(["Tarred road", "Untarred Road", "Bad"]);
      
  form.addMultipleChoiceItem()
      .setTitle("21. Sources of Electricity")
      .setChoiceValues(["IBEDC", "Solar", "Both"])
      .showOtherOption(true);
      
  form.addMultipleChoiceItem()
      .setTitle("22. Drainage condition")
      .setChoiceValues(["Open Drainage", "Covered", "Blocked", "No drainage"]);
      
  form.addMultipleChoiceItem()
      .setTitle("23. Do you have access to street light?")
      .setChoiceValues(["Yes", "No"]);
      
  form.addMultipleChoiceItem()
      .setTitle("24. Waste Disposal")
      .setChoiceValues(["Government collection", "Burning of refuse", "Private collection"])
      .showOtherOption(true);

  // ==========================================
  // SECTION 4: COMMUNITY NEEDS IN ONIYEYE UNIT 4
  // ==========================================
  form.addPageBreakItem().setTitle("SECTION 4: COMMUNITY NEEDS IN ONIYEYE UNIT 4");
  
  form.addCheckboxItem()
      .setTitle("25. Which of these do you have access to in Oniyeye? (Tick all that apply)")
      .setChoiceValues(["School", "Health Centre", "Market", "Police Post", "CCTV camera"]);
      
  form.addMultipleChoiceItem()
      .setTitle("26. Is your area affected by flooding?")
      .setChoiceValues(["Yes", "No"]);
      
  form.addMultipleChoiceItem()
      .setTitle("27. Most urgent development need in Oniyeye")
      .setChoiceValues(["Roads", "Water", "Electricity", "Drainage", "Security gadgets"])
      .showOtherOption(true);
      
  form.addMultipleChoiceItem()
      .setTitle("28. Are you willing to contribute to development?")
      .setChoiceValues(["Yes", "No"]);
      
  form.addCheckboxItem()
      .setTitle("If yes, how? (Select all that apply)")
      .setChoiceValues(["Labour", "Money", "Materials"])
      .showOtherOption(true);
      
  form.addParagraphTextItem().setTitle("29. Biggest problem affecting community development in Oniyeye Unit 4");
  
  form.setConfirmationMessage("Thank you for your time. Your response has been recorded.");
  
  Logger.log("Form created successfully! Edit link: " + form.getEditUrl());
  Logger.log("Live form link to share: " + form.getPublishedUrl());
}