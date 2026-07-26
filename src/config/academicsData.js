import prePrimaryImg from '../assets/pre-primary.webp'
import primaryImg from '../assets/primary.webp'
import middleImg from '../assets/middle.webp'
import daycareImg from '../assets/day-care.webp'

/**
 * Academics Stages Data Configuration
 * Holds detailed curriculum information for all developmental levels.
 */
export const academicsData = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary School',
    ageGroup: 'Ages 3 - 5 Years',
    description: 'Early childhood education focuses on nurturing curiosity, creativity, and basic learning abilities in a joyful environment.',
    image: prePrimaryImg,
    focusAreas: [
      'Play-based experiential learning',
      'Language development & vocabulary',
      'Basic numeracy and shapes recognition',
      'Social interaction & emotional growth',
      'Creative exploration through arts & crafts'
    ]
  },
  {
    id: 'primary',
    title: 'Primary School',
    ageGroup: 'Grades 1st - 5th (Ages 6 - 10)',
    description: 'Designed to strengthen core academic skills while encouraging curiosity and independent, question-driven learning.',
    image: primaryImg,
    focusAreas: [
      'Reading comprehension and creative writing',
      'Fundamental mathematical operations & logic',
      'Basic sciences & environmental studies',
      'Personality development & moral habits',
      'Classroom discipline & group responsibility'
    ]
  },
  {
    id: 'middle',
    title: 'Middle School',
    ageGroup: 'Grades 6th - 8th (Ages 11 - 14)',
    description: 'Prepares students for advanced academic learning while developing analytical thinking, research interest, and personal responsibility.',
    image: middleImg,
    focusAreas: [
      'Advanced language arts & literature',
      'Concept-based mathematics & pre-algebra',
      'Science lab explorations & practical experiments',
      'Social studies, general awareness & civics',
      'Presentation skills, public speaking & debates'
    ]
  },
  {
    id: 'daycare',
    title: 'Daycare Facility',
    ageGroup: 'Toddlers (Ages 1.5 Years+)',
    description: 'Provides a safe, caring, and supportive environment for young children while their parents are at work.',
    image: daycareImg,
    focusAreas: [
      'Safe, monitored & supervised indoor campus',
      'Play and activity-based sensory engagement',
      'Dedicated rest, sleeping & relaxation zones',
      'Interactive games to foster social skills',
      'Qualified, warm child-care professionals'
    ]
  }
]
