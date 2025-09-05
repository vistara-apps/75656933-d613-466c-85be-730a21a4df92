import { LegalGuide, InteractionType } from './types';

export const INTERACTION_TYPES: { value: InteractionType; label: string; icon: string }[] = [
  { value: 'traffic_stop', label: 'Traffic Stop', icon: '🚗' },
  { value: 'search', label: 'Search', icon: '🔍' },
  { value: 'arrest', label: 'Arrest', icon: '⚖️' },
  { value: 'questioning', label: 'Questioning', icon: '❓' },
  { value: 'general', label: 'General', icon: '📋' },
];

export const SAMPLE_GUIDES: LegalGuide[] = [
  {
    guideId: '1',
    title: 'Traffic Stop Rights',
    content: `**Your Rights During a Traffic Stop:**

• You have the right to remain silent
• You are not required to answer questions beyond providing license, registration, and insurance
• You can refuse consent to search your vehicle
• You have the right to record the interaction
• Ask "Am I free to leave?" if the stop seems prolonged

**What NOT to Say:**
• Don't admit guilt ("I was speeding")
• Don't volunteer information
• Don't argue or resist
• Don't lie to officers

**Key Phrases:**
• "I am exercising my right to remain silent"
• "I do not consent to any searches"
• "Am I being detained or am I free to go?"`,
    category: 'traffic_stops',
    language: 'en',
    lastUpdated: new Date(),
  },
  {
    guideId: '2',
    title: 'Search and Seizure Rights',
    content: `**Your Rights During Searches:**

• Police need a warrant, probable cause, or your consent to search
• You can clearly state "I do not consent to this search"
• You have the right to observe the search
• You can ask to see the warrant
• Anything in plain view can be seized

**What NOT to Do:**
• Don't physically resist
• Don't interfere with the search
• Don't touch or move items
• Don't volunteer information about items found

**Important Notes:**
• Consent can be withdrawn at any time
• Document everything you can remember
• Get badge numbers and names if possible`,
    category: 'searches',
    language: 'en',
    lastUpdated: new Date(),
  },
  {
    guideId: '3',
    title: 'Arrest Procedures',
    content: `**Your Rights When Being Arrested:**

• You have the right to remain silent (Miranda Rights)
• You have the right to an attorney
• You cannot be punished for refusing to answer questions
• You have the right to make a phone call
• You should be read your Miranda rights

**What to Do:**
• Stay calm and don't resist
• Clearly invoke your right to remain silent
• Ask for a lawyer immediately
• Remember details for later
• Don't sign anything without a lawyer

**After Arrest:**
• You can make a phone call
• Contact a lawyer as soon as possible
• Don't discuss your case with other inmates
• Document any injuries or mistreatment`,
    category: 'arrests',
    language: 'en',
    lastUpdated: new Date(),
  },
];

export const EMERGENCY_SCRIPTS = {
  traffic_stop: "I am being stopped by police. Location: [LOCATION]. Time: [TIME]. Please monitor this situation.",
  search: "Police are conducting a search. Location: [LOCATION]. Time: [TIME]. I am exercising my rights and not consenting.",
  arrest: "I am being arrested. Location: [LOCATION]. Time: [TIME]. Please contact a lawyer immediately.",
  questioning: "I am being questioned by police. Location: [LOCATION]. Time: [TIME]. I am exercising my right to remain silent.",
  general: "I am in a police interaction. Location: [LOCATION]. Time: [TIME]. Please monitor this situation.",
};

export const STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];
