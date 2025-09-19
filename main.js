function renderCompetencies(container, schema){
  container.innerHTML = '';
  schema.forEach(area => {
    const wrapper = document.createElement('div');
    wrapper.className = 'competency';
    const title = document.createElement('h5');
    title.textContent = area.title;
    wrapper.appendChild(title);

    const subareasDiv = document.createElement('div');
    subareasDiv.className = 'subareas';

    area.subareas.forEach(sub => {
      const subDiv = document.createElement('div');
      subDiv.className = 'subarea';
      const label = document.createElement('div');
      label.textContent = sub.title;

      const ratingDiv = document.createElement('div');
      ratingDiv.className = 'rating';

      for (let r = 1; r <= 5; r++){
        const lbl = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `rating.${area.key}.${sub.key}`;
        input.value = String(r);
        lbl.appendChild(input);
        lbl.appendChild(document.createTextNode(String(r)));
        ratingDiv.appendChild(lbl);
      }

      subDiv.appendChild(label);
      subDiv.appendChild(ratingDiv);
      subareasDiv.appendChild(subDiv);
    });

    wrapper.appendChild(subareasDiv);
    container.appendChild(wrapper);
  });
}

function collectFormData(form){
  const data = {
    generalInformation: {
      name: form.querySelector('[name="generalInformation.name"]').value?.trim() || undefined,
      age: form.querySelector('[name="generalInformation.age"]').value ? Number(form.querySelector('[name="generalInformation.age"]').value) : undefined,
      gender: form.querySelector('input[name="generalInformation.gender"]:checked')?.value || 'Prefer not to say',
      currentRole: form.querySelector('input[name="generalInformation.currentRole"]:checked')?.value,
      otherRole: form.querySelector('[name="generalInformation.otherRole"]').value?.trim() || undefined,
      affiliation: form.querySelector('[name="generalInformation.affiliation"]').value?.trim() || undefined,
      yearsExperience: form.querySelector('[name="generalInformation.yearsExperience"]').value ? Number(form.querySelector('[name="generalInformation.yearsExperience"]').value) : undefined
    },
    competencyRatings: [],
    trainingMethod: {
      preferredFormats: Array.from(form.querySelectorAll('input[name="trainingMethod.preferredFormats"]:checked')).map(x => x.value),
      otherFormat: form.querySelector('[name="trainingMethod.otherFormat"]').value?.trim() || undefined,
      additionalTopics: form.querySelector('[name="trainingMethod.additionalTopics"]').value?.trim() || undefined
    }
  };

  // Collect ratings from radios by name convention rating.area.sub
  const ratingInputs = form.querySelectorAll('input[type="radio"][name^="rating."]');
  const grouped = {};
  ratingInputs.forEach(input => {
    const [_, areaKey, subKey] = input.name.split('.');
    if (!grouped[areaKey]) grouped[areaKey] = {};
    if (input.checked){
      grouped[areaKey][subKey] = Number(input.value);
    }
  });

  // Expand to flat competencyRatings list with titles using schema
  window.COMPETENCY_SCHEMA.forEach(area => {
    area.subareas.forEach(sub => {
      const rating = grouped?.[area.key]?.[sub.key];
      if (rating){
        data.competencyRatings.push({
          areaKey: area.key,
          areaTitle: area.title,
          subareaKey: sub.key,
          subareaTitle: sub.title,
          rating
        });
      }
    });
  });

  return data;
}

function setupOtherFormatToggle(){
  const check = document.getElementById('otherFormatCheck');
  const input = document.getElementById('otherFormatInput');
  function update(){
    input.disabled = !check.checked;
    if (!check.checked){ input.value = ''; }
  }
  check.addEventListener('change', update);
  update();
}

async function submitForm(data){
  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok){
    const t = await res.json().catch(()=>({ message: 'Request failed' }));
    throw new Error(t?.message || 'Request failed');
  }
  return res.json();
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('competencyContainer');
  renderCompetencies(container, window.COMPETENCY_SCHEMA);
  setupOtherFormatToggle();

  const form = document.getElementById('assessmentForm');
  const status = document.getElementById('status');
  const downloadCsv = document.getElementById('downloadCsv');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Submitting...';
    try{
      const payload = collectFormData(form);
      const result = await submitForm(payload);
      status.textContent = `Submitted! Reference: ${result.id}`;
      form.reset();
      renderCompetencies(container, window.COMPETENCY_SCHEMA);
      setupOtherFormatToggle();
    }catch(err){
      status.textContent = `Error: ${err.message}`;
      status.style.color = '#fca5a5';
    }
  });

  downloadCsv.addEventListener('click', async (e) => {
    e.preventDefault();
    try{
      const res = await fetch('/api/submissions.csv');
      if(!res.ok) throw new Error('Failed to download CSV');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `submissions_${Date.now()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }catch(err){
      status.textContent = `CSV error: ${err.message}`;
    }
  });
});


