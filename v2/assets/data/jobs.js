/*
 * Vacancies (careers.html). One record per vacancy; becomes an Umbraco "Vacancy" item later.
 * DEMO: the titles are the ones on the current About page; Fernandes still has to supply
 * the real, current vacancies with their texts. Remove `demo: true` once a text is confirmed.
 * id: anchor on careers.html (careers.html#automotive-technician)
 */
window.FAH_JOBS = [
  {
    id: 'automotive-technician', demo: true,
    title: 'Automotive Technician', dept: 'Workshop', place: 'Paramaribo', hours: 'Full-time',
    intro: 'You maintain and repair Honda, GAC and Isuzu vehicles in our workshop on Keizerstraat, from periodic service to diagnosis.',
    tasks: ['Periodic maintenance and repairs', 'Diagnosis with the brand equipment', 'Reporting work and parts used'],
    profile: ['MBO level technical education (automotive)', 'Experience in a workshop is a plus', 'Willing to keep learning: training by the brands']
  },
  {
    id: 'sales-representative-fleet', demo: true,
    title: 'Sales Representative Fleet', dept: 'Sales', place: 'Paramaribo', hours: 'Full-time',
    intro: 'You advise companies on new vehicles, lease and fleet solutions, and build long-term relationships with them.',
    tasks: ['Visiting and advising business customers', 'Preparing quotes and lease proposals', 'Following up deliveries with the team'],
    profile: ['Commercial education or experience', 'Driver\'s licence', 'Good in Dutch and English']
  },
  {
    id: 'sales-representative-parts', demo: true,
    title: 'Sales Representative Parts', dept: 'Parts', place: 'Paramaribo', hours: 'Full-time',
    intro: 'You sell original parts and accessories to workshops, companies and private customers.',
    tasks: ['Advising customers at the counter and by phone', 'Preparing quotes and orders', 'Keeping in touch with regular customers'],
    profile: ['Technical interest, knowledge of car parts is a plus', 'Customer-oriented', 'Good in Dutch and English']
  },
  {
    id: 'parts-assistant', demo: true,
    title: 'Parts Assistant', dept: 'Parts', place: 'Guyana', hours: 'Full-time',
    intro: 'You support the parts department: receiving, storing and issuing parts, and keeping stock accurate.',
    tasks: ['Receiving and checking deliveries', 'Picking and issuing parts', 'Stock counts'],
    profile: ['Accurate and organised', 'Experience in a warehouse is a plus', 'Good in English']
  }
];
window.FAH_JOBS_MAIL = 'FAH.HRM@Fernandes.sr';
