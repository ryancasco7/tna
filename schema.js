// Declarative schema for competency areas and subareas
window.COMPETENCY_SCHEMA = [
  {
    key: 'teaching_strategies',
    title: '1. Teaching Strategies and Pedagogies',
    subareas: [
      { key: 'inquiry_based', title: 'Inquiry-Based Learning' },
      { key: 'project_based', title: 'Project-Based Learning' },
      { key: 'cooperative_learning', title: 'Cooperative Learning' },
      { key: 'direct_instruction', title: 'Direct Instruction' },
      { key: 'contextualized_localized', title: 'Contextualized and Localized Teaching' }
    ]
  },
  {
    key: 'classroom_management',
    title: '2. Classroom Management Techniques',
    subareas: [
      { key: 'managing_disruptive', title: 'Managing disruptive behavior' },
      { key: 'establishing_routines', title: 'Establishing routines' },
      { key: 'positive_reinforcement', title: 'Use of positive reinforcement' },
      { key: 'time_on_task', title: 'Time-on-task management' },
      { key: 'learner_self_discipline', title: 'Promoting learner self-discipline' }
    ]
  },
  {
    key: 'literacy_numeracy_early',
    title: '3. Teaching Literacy and Numeracy in Early Grades',
    subareas: [
      { key: 'phonemic_awareness', title: 'Phonemic awareness' },
      { key: 'reading_comprehension', title: 'Reading comprehension strategies' },
      { key: 'number_recognition', title: 'Number recognition and counting' },
      { key: 'basic_operations', title: 'Teaching basic operations' },
      { key: 'teaching_aids', title: 'Use of teaching aids (big books, flashcards, manipulatives)' }
    ]
  },
  {
    key: 'differentiated_inclusive',
    title: '4. Differentiated Instruction and Inclusive Education',
    subareas: [
      { key: 'classroom_modifications', title: 'Classroom modifications' },
      { key: 'ieps', title: 'Individualized Education Plans (IEPs)' },
      { key: 'assistive_technologies', title: 'Use of assistive technologies' },
      { key: 'multisensory', title: 'Multisensory teaching strategies' },
      { key: 'adapting_lessons', title: 'Adapting lessons for learners with diverse needs' }
    ]
  },
  {
    key: 'integrating_ict',
    title: '5. Integrating ICT in the Classroom',
    subareas: [
      { key: 'google_workspace', title: 'Google Workspace (Docs, Slides, Classroom)' },
      { key: 'digital_quizzes', title: 'Creating digital quizzes and interactive content' },
      { key: 'lms', title: 'Use of learning management systems' },
      { key: 'blended_learning', title: 'Blended learning strategies' },
      { key: 'internet_safety', title: 'Internet safety and digital responsibility' }
    ]
  },
  {
    key: 'assessment_evaluation',
    title: '6. Assessment and Evaluation of Learning',
    subareas: [
      { key: 'designing_assessments', title: 'Designing formative and summative assessments' },
      { key: 'rubrics', title: 'Rubric and checklist development' },
      { key: 'performance_based', title: 'Conducting performance-based assessments' },
      { key: 'analyzing_data', title: 'Analyzing and using test data' },
      { key: 'timely_feedback', title: 'Giving timely feedback' }
    ]
  },
  {
    key: 'child_protection',
    title: '7. Child Protection and Safe Learning Environment',
    subareas: [
      { key: 'recognizing_abuse', title: 'Recognizing signs of abuse' },
      { key: 'safety_procedures', title: 'Classroom safety procedures' },
      { key: 'reporting_protocols', title: 'Reporting protocols and responsibilities' },
      { key: 'anti_bullying', title: 'Anti-bullying policies' },
      { key: 'gender_sensitivity', title: 'Promoting gender sensitivity and equity' }
    ]
  },
  {
    key: 'parent_community_engagement',
    title: '8. Parent and Community Engagement in Learning',
    subareas: [
      { key: 'home_visits', title: 'Conducting home visits' },
      { key: 'pt_conferences', title: 'Parent-teacher conferences' },
      { key: 'community_resource', title: 'Involving community resource persons' },
      { key: 'slacs', title: 'Establishing School Learning Action Cells (SLACs)' },
      { key: 'community_programs', title: 'Organizing community reading/learning programs' }
    ]
  },
  {
    key: 'twenty_first_century_skills',
    title: '9. Teaching 21st Century Skills',
    subareas: [
      { key: 'critical_thinking', title: 'Critical thinking activities' },
      { key: 'problem_solving', title: 'Problem-solving tasks' },
      { key: 'teamwork', title: 'Teamwork and collaboration projects' },
      { key: 'creativity', title: 'Creativity and innovation in lesson design' },
      { key: 'communication', title: 'Communication skills development' }
    ]
  },
  {
    key: 'values_character',
    title: '10. Values Education and Character Development',
    subareas: [
      { key: 'integrating_values', title: 'Integrating values in daily lessons' },
      { key: 'positive_behavior_support', title: 'Positive behavior support' },
      { key: 'service_learning', title: 'Service-learning activities' },
      { key: 'role_playing', title: 'Role-playing and storytelling' },
      { key: 'respect_empathy', title: 'Respect and empathy development' }
    ]
  },
  {
    key: 'remedial_strategies',
    title: '11. Remedial Teaching Strategies',
    subareas: [
      { key: 'catch_up', title: 'Designing catch-up sessions' },
      { key: 'one_on_one', title: 'One-on-one support techniques' },
      { key: 'grouping_strategies', title: 'Grouping strategies for remediation' },
      { key: 'tracking_progress', title: 'Tracking learner progress' },
      { key: 'lrp_design', title: 'Learning Recovery Program (LRP) design' }
    ]
  },
  {
    key: 'mental_health_wellbeing',
    title: '12. Mental Health and Well-being for Educators',
    subareas: [
      { key: 'time_stress', title: 'Time and stress management' },
      { key: 'teacher_burnout', title: 'Recognizing teacher burnout' },
      { key: 'wellness_programs', title: 'Wellness programs and mindfulness' },
      { key: 'work_life_balance', title: 'Work-life balance strategies' },
      { key: 'peer_support', title: 'Peer support and mentoring' }
    ]
  },
  {
    key: 'curriculum_development',
    title: '13. Curriculum Development and Planning',
    subareas: [
      { key: 'mapping_alignment', title: 'Curriculum mapping and alignment' },
      { key: 'lesson_planning', title: 'Lesson planning techniques' },
      { key: 'selecting_materials', title: 'Selecting appropriate instructional materials' },
      { key: 'contextualization', title: 'Contextualization and indigenization' },
      { key: 'spiral_progression', title: 'Spiral progression and integration' }
    ]
  }
];


