import os
from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from app.config import settings

class PDFService:
    def generate_assessment_pdf(self, assessment, user) -> str:
        os.makedirs(settings.REPORTS_DIR, exist_ok=True)
        pdf_filename = f"diapredict_risk_report_{assessment.id}.pdf"
        pdf_path = os.path.join(settings.REPORTS_DIR, pdf_filename)

        doc = SimpleDocTemplate(
            pdf_path,
            pagesize=letter,
            rightMargin=36,
            leftMargin=36,
            topMargin=36,
            bottomMargin=36
        )

        styles = getSampleStyleSheet()

        title_style = ParagraphStyle(
            'BrandTitle',
            parent=styles['Heading1'],
            fontName='Helvetica-Bold',
            fontSize=20,
            leading=24,
            textColor=colors.HexColor('#0F172A'),
            spaceAfter=2
        )

        subtitle_style = ParagraphStyle(
            'BrandSubtitle',
            parent=styles['Normal'],
            fontName='Helvetica-Bold',
            fontSize=12,
            leading=15,
            textColor=colors.HexColor('#2563EB'),
            spaceAfter=12
        )

        h2_style = ParagraphStyle(
            'Heading2Custom',
            parent=styles['Heading2'],
            fontName='Helvetica-Bold',
            fontSize=11.5,
            leading=15,
            textColor=colors.HexColor('#0F172A'),
            spaceBefore=8,
            spaceAfter=4
        )

        body_style = ParagraphStyle(
            'BodyCustom',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=9,
            leading=12.5,
            textColor=colors.HexColor('#334155')
        )

        explanation_style = ParagraphStyle(
            'ExplanationText',
            parent=styles['Normal'],
            fontName='Helvetica-Oblique',
            fontSize=8,
            leading=11,
            textColor=colors.HexColor('#475569')
        )

        disclaimer_style = ParagraphStyle(
            'DisclaimerText',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=7.5,
            leading=10.5,
            textColor=colors.HexColor('#64748B')
        )

        next_step_style = ParagraphStyle(
            'NextStepText',
            parent=styles['Normal'],
            fontName='Helvetica-Bold',
            fontSize=9,
            leading=12.5,
            textColor=colors.HexColor('#1E3A8A')
        )

        elements = []

        # Header - DiaPredict Branding
        elements.append(Paragraph("DiaPredict", title_style))
        elements.append(Paragraph("Diabetes Risk Assessment Report", subtitle_style))
        elements.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#2563EB'), spaceAfter=10))

        # 1. Demographics & Assessment Info Table
        date_str = assessment.created_at.strftime("%B %d, %Y at %I:%M %p") if hasattr(assessment.created_at, 'strftime') else str(assessment.created_at)
        user_data = [
            [Paragraph("<b>Patient Name:</b>", body_style), Paragraph(str(user.full_name), body_style),
             Paragraph("<b>Assessment ID:</b>", body_style), Paragraph(f"#{assessment.id}", body_style)],
            [Paragraph("<b>Age:</b>", body_style), Paragraph(f"{assessment.age} years", body_style),
             Paragraph("<b>Gender:</b>", body_style), Paragraph(str(assessment.gender), body_style)],
            [Paragraph("<b>Email:</b>", body_style), Paragraph(str(user.email), body_style),
             Paragraph("<b>Assessment Date:</b>", body_style), Paragraph(date_str, body_style)]
        ]

        user_table = Table(user_data, colWidths=[1.3*inch, 2.2*inch, 1.4*inch, 2.3*inch])
        user_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F8FAFC')),
            ('PADDING', (0, 0), (-1, -1), 4),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor('#E2E8F0')),
            ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#F1F5F9'))
        ]))
        elements.append(user_table)
        elements.append(Spacer(1, 8))

        # 2. Risk Overview Result Table
        is_lower_risk = assessment.risk_level == "Lower Estimated Risk"
        risk_color_hex = '#16A34A' if is_lower_risk else '#DC2626'

        prob_val = getattr(assessment, 'probability_or_confidence', 0.0)
        if prob_val < 0.001:
            prob_str = "<0.1%"
        else:
            prob_str = f"{round(prob_val * 100, 1)}%"

        result_data = [
            [Paragraph("<b>Estimated Diabetes Risk:</b>", body_style),
             Paragraph(f"<font color='{risk_color_hex}'><b>{assessment.risk_level}</b></font>", body_style)],
            [Paragraph("<b>Estimated Diabetes Probability:</b>", body_style),
             Paragraph(f"<b>{prob_str}</b>", body_style)]
        ]

        result_table = Table(result_data, colWidths=[2.6*inch, 4.6*inch])
        result_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#EFF6FF')),
            ('PADDING', (0, 0), (-1, -1), 6),
            ('BOX', (0, 0), (-1, -1), 1, colors.HexColor('#BFDBFE'))
        ]))
        elements.append(result_table)
        elements.append(Spacer(1, 4))

        exp_text = "Estimated diabetes probability is the model's statistical estimate based on the information provided. It is not a medical diagnosis."
        elements.append(Paragraph(exp_text, explanation_style))
        elements.append(Spacer(1, 8))

        # 3. Submitted Health Measurements Table
        elements.append(Paragraph("Submitted Health Measurements", h2_style))

        def get_bmi_status(bmi):
            if bmi < 18.5: return "Underweight"
            elif bmi < 25: return "Normal Range"
            elif bmi < 30: return "Overweight"
            else: return "Obese Range"

        def get_hba1c_status(val):
            if val < 5.7: return "Normal Range"
            elif val < 6.5: return "Elevated / Monitor"
            else: return "Higher Than Typical"

        def get_glucose_status(val):
            if val < 100: return "Normal Fasting Range"
            elif val < 140: return "Moderate / Monitor"
            else: return "Elevated Range"

        bmi_st = get_bmi_status(assessment.bmi)
        hba1c_st = get_hba1c_status(assessment.HbA1c_level)
        glu_st = get_glucose_status(assessment.blood_glucose_level)

        metrics_data = [
            [Paragraph("<font color='white'><b>Measurement</b></font>", body_style),
             Paragraph("<font color='white'><b>Your Value</b></font>", body_style),
             Paragraph("<font color='white'><b>Reference Category</b></font>", body_style)],
            [Paragraph("BMI (Body Mass Index)", body_style), Paragraph(f"{assessment.bmi} kg/m²", body_style), Paragraph(bmi_st, body_style)],
            [Paragraph("HbA1c Level", body_style), Paragraph(f"{assessment.HbA1c_level}%", body_style), Paragraph(hba1c_st, body_style)],
            [Paragraph("Blood Glucose Level", body_style), Paragraph(f"{assessment.blood_glucose_level} mg/dL", body_style), Paragraph(glu_st, body_style)],
            [Paragraph("Hypertension Status", body_style), Paragraph("Yes" if assessment.hypertension == 1 else "No", body_style), Paragraph("Medical History", body_style)],
            [Paragraph("Heart Disease History", body_style), Paragraph("Yes" if assessment.heart_disease == 1 else "No", body_style), Paragraph("Medical History", body_style)],
            [Paragraph("Smoking Status", body_style), Paragraph(str(assessment.smoking_history), body_style), Paragraph("Lifestyle Record", body_style)]
        ]

        metrics_table = Table(metrics_data, colWidths=[2.5*inch, 2.2*inch, 2.5*inch])
        metrics_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0F172A')),
            ('PADDING', (0, 0), (-1, -1), 4),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
            ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#FFFFFF'))
        ]))
        elements.append(metrics_table)
        elements.append(Spacer(1, 8))

        # 4. Understanding Your Result (DYNAMIC BY RISK LEVEL)
        elements.append(Paragraph("Understanding Your Result", h2_style))
        if is_lower_risk:
            understanding_text = (
                "Your assessment indicates a <b>lower estimated risk</b> of diabetes based on the information provided. "
                "Your current measurements are generally consistent with a lower estimated risk classification. "
                "Continue maintaining healthy lifestyle habits and routine health monitoring."
            )
        else:
            understanding_text = (
                "Your assessment indicates a <b>higher estimated risk</b> of diabetes based on the information provided. "
                "Some of the health measurements submitted may be associated with increased diabetes risk. "
                "Consider discussing these results with a qualified healthcare professional."
            )
        elements.append(Paragraph(understanding_text, body_style))
        elements.append(Spacer(1, 8))

        # 5. Your Health Indicators (DYNAMIC OBSERVATIONS PER MEASUREMENT)
        elements.append(Paragraph("Your Health Indicators", h2_style))
        indicators = []

        # BMI Observation
        if assessment.bmi < 25.0:
            indicators.append(f"• <b>BMI ({assessment.bmi} kg/m²):</b> Within typical healthy reference range (18.5–24.9 kg/m²).")
        elif assessment.bmi < 30.0:
            indicators.append(f"• <b>BMI ({assessment.bmi} kg/m²):</b> Elevated above optimal range (overweight classification). Body mass index is an important factor in metabolic evaluation.")
        else:
            indicators.append(f"• <b>BMI ({assessment.bmi} kg/m²):</b> Significantly elevated above standard reference ranges (obese classification). Higher body mass index increases overall metabolic load.")

        # HbA1c Observation
        if assessment.HbA1c_level < 5.7:
            indicators.append(f"• <b>HbA1c ({assessment.HbA1c_level}%):</b> Within normal clinical reference range (&lt;5.7%).")
        elif assessment.HbA1c_level < 6.5:
            indicators.append(f"• <b>HbA1c ({assessment.HbA1c_level}%):</b> Elevated in the prediabetes monitor range (5.7–6.4%). Consider reviewing this marker with a healthcare professional.")
        else:
            indicators.append(f"• <b>HbA1c ({assessment.HbA1c_level}%):</b> Elevated relative to standard reference ranges (&ge;6.5%) and warrants clinical evaluation.")

        # Glucose Observation
        if assessment.blood_glucose_level < 100:
            indicators.append(f"• <b>Blood Glucose ({assessment.blood_glucose_level} mg/dL):</b> Within normal fasting reference range (&lt;100 mg/dL).")
        elif assessment.blood_glucose_level < 140:
            indicators.append(f"• <b>Blood Glucose ({assessment.blood_glucose_level} mg/dL):</b> Mildly elevated above optimal fasting levels.")
        else:
            indicators.append(f"• <b>Blood Glucose ({assessment.blood_glucose_level} mg/dL):</b> Elevated relative to standard reference ranges.")

        # Hypertension Observation
        if assessment.hypertension == 1:
            indicators.append("• <b>Hypertension History:</b> Recorded history of high blood pressure, which may compound cardiovascular and metabolic risks.")
        else:
            indicators.append("• <b>Hypertension History:</b> No history of high blood pressure recorded.")

        # Heart Disease Observation
        if assessment.heart_disease == 1:
            indicators.append("• <b>Heart Disease History:</b> Recorded history of cardiovascular disease requiring ongoing medical oversight.")
        else:
            indicators.append("• <b>Heart Disease History:</b> No history of cardiovascular disease recorded.")

        # Smoking Status Observation
        smk = str(assessment.smoking_history).lower()
        if smk == 'never':
            indicators.append("• <b>Smoking Status:</b> Non-smoker status supports optimal vascular and metabolic health.")
        elif smk == 'former':
            indicators.append("• <b>Smoking Status:</b> Former smoker — continued abstinence protects cardiovascular health.")
        else:
            indicators.append(f"• <b>Smoking Status:</b> Recorded tobacco exposure status ({assessment.smoking_history}) may contribute to metabolic and vascular stress.")

        for ind in indicators:
            elements.append(Paragraph(ind, body_style))
            elements.append(Spacer(1, 2))
        elements.append(Spacer(1, 6))

        # 6. General Wellness Guidance & Next Step (DYNAMIC BY RISK LEVEL)
        elements.append(Paragraph("General Wellness Guidance", h2_style))
        if is_lower_risk:
            guidance_items = [
                "• Enjoy balanced meals rich in non-starchy vegetables, legumes, and whole fiber-rich grains.",
                "• Engage in at least 150 minutes of moderate aerobic physical activity per week.",
                "• Maintain a stable healthy body weight and adequate daily hydration.",
                "• Continue scheduling routine preventive health check-ups with your physician."
            ]
            next_step_text = "<b>Recommended Next Step:</b> Continue your healthy daily lifestyle habits and schedule routine annual health check-ups with your healthcare provider."
        else:
            guidance_items = [
                "• Consider discussing these results and specific measurements with a qualified healthcare professional.",
                "• Prioritize non-starchy vegetables, legumes, and whole complex grains while limiting refined sugars.",
                "• Remain physically active as appropriate for your personal health status.",
                "• Regularly monitor blood glucose and body mass index trends over time."
            ]
            next_step_text = "<b>Recommended Next Step:</b> Consider scheduling a follow-up consultation with a qualified healthcare professional to review these laboratory markers and receive personalized clinical guidance."

        for item in guidance_items:
            elements.append(Paragraph(item, body_style))
            elements.append(Spacer(1, 2))
        elements.append(Spacer(1, 6))

        # Recommended Next Step Banner
        elements.append(Paragraph(next_step_text, next_step_style))
        elements.append(Spacer(1, 10))

        # 7. Single Medical Disclaimer Section
        elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#CBD5E1'), spaceAfter=6))
        disclaimer_header = Paragraph("<b>Medical Disclaimer</b>", ParagraphStyle('DisHeader', parent=disclaimer_style, fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.HexColor('#0F172A')))
        elements.append(disclaimer_header)
        disclaimer_body = (
            "DiaPredict provides an educational machine-learning-based risk estimate and does not provide a medical diagnosis. "
            "This report should not replace professional medical advice, diagnosis, or treatment. "
            "Please consult a qualified healthcare professional for clinical guidance."
        )
        elements.append(Paragraph(disclaimer_body, disclaimer_style))

        doc.build(elements)
        return pdf_path

pdf_service = PDFService()
