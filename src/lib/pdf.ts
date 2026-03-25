import { HistoryEntry, HealthResults } from '@/types';

export async function exportToPDF(data: HistoryEntry, results: HealthResults) {
  const { jsPDF } = await import('jspdf');
  const autoTable = (await import('jspdf-autotable')).default;

  const doc = new jsPDF();

  // Header
  doc.setFontSize(24);
  doc.setTextColor(59, 130, 246);
  doc.text('Health Report', 105, 20, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });

  // Personal Info
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text('Personal Information', 14, 45);

  autoTable(doc, {
    startY: 50,
    head: [['Field', 'Value']],
    body: [
      ['Age', `${data.age} years`],
      ['Gender', data.gender.charAt(0).toUpperCase() + data.gender.slice(1)],
      ['Height', `${data.height} cm`],
      ['Weight', `${data.weight} kg`],
      ['Activity Level', data.activityLevel.replace(/_/g, ' ')],
      ['Goal', data.goal.replace(/_/g, ' ')],
    ],
    theme: 'striped',
    headStyles: { fillColor: [59, 130, 246] },
  });

  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  // Health Metrics
  doc.text('Health Metrics', 14, finalY);

  autoTable(doc, {
    startY: finalY + 5,
    head: [['Metric', 'Value']],
    body: [
      ['BMR', `${results.bmr} kcal/day`],
      ['TDEE', `${results.tdee} kcal/day`],
      ['Target Calories', `${results.targetCalories} kcal/day`],
      ['BMI', `${results.bmi}`],
      ['BMI Category', results.bmiCategory],
    ],
    theme: 'striped',
    headStyles: { fillColor: [16, 185, 129] },
  });

  const macrosY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  // Macros
  doc.text('Daily Macronutrients', 14, macrosY);

  autoTable(doc, {
    startY: macrosY + 5,
    head: [['Nutrient', 'Amount', 'Calories']],
    body: [
      ['Protein', `${results.macros.protein}g`, `${results.macros.protein * 4} kcal`],
      ['Carbohydrates', `${results.macros.carbs}g`, `${results.macros.carbs * 4} kcal`],
      ['Fat', `${results.macros.fat}g`, `${results.macros.fat * 9} kcal`],
    ],
    theme: 'striped',
    headStyles: { fillColor: [139, 92, 246] },
  });

  doc.save('health-report.pdf');
}
