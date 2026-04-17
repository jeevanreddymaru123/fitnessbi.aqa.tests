export const USER_CREDENTIALS = {
  username: "Jeevan.reddymaru@abcfitness.com",
  password: "Hello123!", 
}

export const GMAILUSER_CREDENTIALS = {
  username: "jeevanmaru1205@gmail.com",
  password: "premalatha@12",
}

export const SET_NEWPASSWORD = {
  username: "Insights_Playwright_Automation_Service_Account@fitnessbi.com",
  newPassword: "Hello123!",
}

export const MAILBOX = {
  mailUrl: "https://outlook.office.com/",
  username: "Insights_Playwright_Automation_Service_Account@fitnessbi.com",
  password: "Welcome@bhavna1992"
}
 
export const LOGIN_CREDENTIALS: Record<string, { username: string; password: string }> = {
  "Super Global Admin": { username: "SGA_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!"},
  "Internal ABC Admin": { username: "IABCA_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!"},
  "Global Admin": { username: "GA_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!"},
  "Analyze Admin": { username: "AA_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!" },
  "Analyze Manager": { username: "AM_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!" },
  "Analyze Reports Viewer": { username: "ARV_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!" },
  "Customize Admin": { username: "CA_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!" },
  "Customize Manager": { username: "CM_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!" },
  "Customize Reports Viewer": { username: "CRV_Insights_AQA_e2e_test@fitnessbi.com", password: "Hello123!" },
};

export const BASE_URL = {
  testEnv: "https://test.fitnessbi.com",
  stgEnv: "https://v2.fitnessbi.com",
  prodEnv: "https://app.fitnessbi.com",
  local: "https://localhost:5001",
}[process.env.ENV || "testEnv"];
