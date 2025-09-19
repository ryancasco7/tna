const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/training_needs_assessment';
const PORT = process.env.PORT || 3000;

// Shared competency schema (order defines numbering for CSV)
const COMPETENCY_SCHEMA = [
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

function slugify(str){
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_');
}

// Mongoose model
const submissionSchema = new mongoose.Schema(
  {
    generalInformation: {
      name: { type: String },
      age: { type: Number, min: 0, max: 120 },
      gender: { type: String, enum: ['Male', 'Female', 'Prefer not to say', 'Other'], default: 'Prefer not to say' },
      currentRole: {
        type: String,
        enum: [
          'Public School Teacher',
          'Pre-Service Teacher',
          'Parent',
          'Community Leader',
          'Other'
        ]
      },
      otherRole: { type: String },
      affiliation: { type: String },
      yearsExperience: { type: Number, min: 0, max: 80 }
    },
    competencyRatings: [
      {
        areaKey: { type: String, required: true },
        areaTitle: { type: String, required: true },
        subareaKey: { type: String, required: true },
        subareaTitle: { type: String, required: true },
        rating: { type: Number, min: 1, max: 5, required: true }
      }
    ],
    trainingMethod: {
      preferredFormats: [{ type: String }],
      otherFormat: { type: String },
      additionalTopics: { type: String }
    }
  },
  { timestamps: true }
);

const Submission = mongoose.model('Submission', submissionSchema);

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.post('/api/submissions', async (req, res) => {
  try {
    const payload = req.body;

    // Basic shape validation
    if (!payload || typeof payload !== 'object') {
      return res.status(400).json({ message: 'Invalid payload' });
    }

    const submission = new Submission(payload);
    await submission.validate();
    const saved = await submission.save();
    res.status(201).json({ id: saved._id, createdAt: saved.createdAt });
  } catch (error) {
    console.error('Failed to save submission', error);
    res.status(400).json({ message: 'Validation or save failed', error: error.message });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// CSV export of submissions with numbered subarea columns (e.g., 1.1_inquiry_based_learning)
app.get('/api/submissions.csv', async (req, res) => {
  try {
    const submissions = await Submission.find({}).lean();

    // Build ordered column headers
    const numberedColumns = [];
    COMPETENCY_SCHEMA.forEach((area, ai) => {
      area.subareas.forEach((sub, si) => {
        const numbered = `${ai + 1}.${si + 1}_${slugify(sub.title)}`;
        numberedColumns.push({ key: `${area.key}.${sub.key}`, header: numbered });
      });
    });

    const fixedCols = [
      { header: 'submission_id', pick: (s) => String(s._id) },
      { header: 'created_at', pick: (s) => new Date(s.createdAt).toISOString() },
      { header: 'name', pick: (s) => s.generalInformation?.name ?? '' },
      { header: 'age', pick: (s) => s.generalInformation?.age ?? '' },
      { header: 'gender', pick: (s) => s.generalInformation?.gender ?? '' },
      { header: 'current_role', pick: (s) => s.generalInformation?.currentRole ?? '' },
      { header: 'other_role', pick: (s) => s.generalInformation?.otherRole ?? '' },
      { header: 'affiliation', pick: (s) => s.generalInformation?.affiliation ?? '' },
      { header: 'years_experience', pick: (s) => s.generalInformation?.yearsExperience ?? '' },
      { header: 'preferred_formats', pick: (s) => (s.trainingMethod?.preferredFormats || []).join('; ') },
      { header: 'other_format', pick: (s) => s.trainingMethod?.otherFormat ?? '' },
      { header: 'additional_topics', pick: (s) => s.trainingMethod?.additionalTopics ?? '' }
    ];

    const headerRow = fixedCols.map(c => c.header).concat(numberedColumns.map(c => c.header));

    function csvEscape(val){
      if (val === null || val === undefined) return '';
      const str = String(val);
      if (/[,"\n]/.test(str)) return '"' + str.replace(/"/g, '""') + '"';
      return str;
    }

    const lines = [];
    lines.push(headerRow.join(','));

    submissions.forEach((s) => {
      const row = [];
      // Fixed columns
      fixedCols.forEach(col => row.push(csvEscape(col.pick(s))));
      // Ratings map for quick lookup
      const ratingMap = {};
      (s.competencyRatings || []).forEach(r => {
        ratingMap[`${r.areaKey}.${r.subareaKey}`] = r.rating;
      });
      // Numbered columns as numeric (no quotes unless needed)
      numberedColumns.forEach(col => {
        const v = ratingMap[col.key];
        if (typeof v === 'number') {
          row.push(String(v));
        } else {
          row.push('');
        }
      });
      lines.push(row.join(','));
    });

    const filename = `submissions_${Date.now()}.csv`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(lines.join('\n'));
  } catch (err) {
    console.error('CSV export failed', err);
    res.status(500).json({ message: 'CSV export failed', error: err.message });
  }
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: 'training_needs_assessment' });
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

start();


