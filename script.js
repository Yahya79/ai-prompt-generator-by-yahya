// دالة التحكم في إظهار وإخفاء حقول الإدخال
function toggleFields() {
    const selectedRadio = document.querySelector('.framework-selector-buttons input[name="framework"]:checked');
    const selectedFramework = selectedRadio ? selectedRadio.value : '';

    document.getElementById('frameworkValueHolder').value = selectedFramework;

    const allFields = document.querySelectorAll('#promptForm .form-group');
    allFields.forEach(field => {
        field.classList.remove('visible-field');
        field.classList.add('hidden-field');
    });

    if (selectedFramework) {
        const fieldsToShow = document.querySelectorAll(`[data-frameworks*="${selectedFramework}"]`);
        fieldsToShow.forEach(field => {
            field.classList.remove('hidden-field');
            field.classList.add('visible-field');
        });
    }
}

// دالة توليد الأمر الاحترافي 
function generatePrompt() {
    const framework = document.getElementById('frameworkValueHolder').value; 
    let promptText = "";
    
    if (!framework) {
        alert("الرجاء اختيار منهجية بناء الأمر أولاً.");
        return;
    }

    const addField = (id, fullLabel) => {
        const value = document.getElementById(id).value.trim();
        if (value) {
            promptText += `\n${fullLabel}:\n${value}\n`; 
        }
    };

    let frameworkTitle = "";
    if (framework === 'Analysis') {
        frameworkTitle = "المهمة المطلوبة (بمنهجية تحليل البيانات والمعلومات):";
        promptText += frameworkTitle;
        addField('instructions', 'التوجيهات المحددة');
        addField('context', 'السياق والخلفية');
        addField('inputData', 'البيانات المدخلة');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Agent') {
        frameworkTitle = "المهمة المطلوبة (بمنهجية محاكاة دور الخبير والوكيل):";
        promptText += frameworkTitle;
        addField('role', 'الدور والصفة المتقمصة');
        addField('context', 'السياق والخلفية');
        addField('instructions', 'التوجيهات المحددة');
        addField('examples', 'الأمثلة للتطبيق');
        addField('constraints', 'القيود والشروط الزمنية/الشكلية');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Content') {
        frameworkTitle = "المهمة المطلوبة (بمنهجية صياغة المحتوى التوليدي والتأثيري):";
        promptText += frameworkTitle;
        addField('message', 'الفكرة الجوهرية للرسالة');
        addField('intention', 'الهدف من التفاعل');
        addField('context', 'السياق والخلفية');
        addField('rhythmStyle', 'النبرة والأسلوب');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Marketing') {
        frameworkTitle = "المهمة المطلوبة (بمنهجية الحملات الترويجية والتسويقية):";
        promptText += frameworkTitle;
        addField('context', 'السياق والخلفية');
        addField('offer', 'المنتج أو الخدمة المُقدمة');
        addField('styleMarketing', 'الأسلوب التسويقي والنبرة العامة');
        addField('targetAudience', 'الجمهور المستهدف');
        addField('constraints', 'القيود والشروط الزمنية/الشكلية');
        addField('desiredResult', 'النتيجة المرجوة من الحملة');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    }
    
    promptText += "\n----------------------------------------\n";
    document.getElementById('generatedPrompt').value = promptText.trim();
}

// ----------------------------------------
// وظائف التحكم (copyPrompt, clearForm, etc.)
// ----------------------------------------

function copyPrompt() {
    const promptArea = document.getElementById('generatedPrompt');
    if (promptArea.value.trim() === "") {
        alert("لا يوجد أمر لنسخه.");
        return;
    }
    promptArea.select(); 
    document.execCommand('copy'); 
    alert("تم نسخ الأمر الاحترافي بنجاح!");
}

function clearForm() {
    if (confirm("هل أنت متأكد من مسح جميع المدخلات والمخرجات؟")) {
        document.getElementById('promptForm').reset();
        document.getElementById('generatedPrompt').value = "";
        
        const radioButtons = document.querySelectorAll('.framework-selector-buttons input[name="framework"]');
        radioButtons.forEach(radio => radio.checked = false);
        document.getElementById('frameworkValueHolder').value = "";

        toggleFields(); 
    }
}

function exportPrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لتصديره.");
        return;
    }
    const blob = new Blob([promptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AI_Prompt_Export.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function printPrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لطباعته.");
        return;
    }
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>طباعة الأمر</title>');
    printWindow.document.write('</head><body dir="rtl" style="font-family: Cairo, Arial, sans-serif; padding: 20px;">');
    printWindow.document.write('<h2>الأمر الاحترافي المُجهز</h2>');
    printWindow.document.write('<pre style="white-space: pre-wrap; word-wrap: break-word; font-size: 16px;">' + promptText + '</pre>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}

function sharePrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لمشاركته.");
        return;
    }

    if (navigator.share) {
        navigator.share({
            title: 'الأمر الاحترافي للذكاء الاصطناعي',
            text: promptText,
        }).then(() => {
            console.log('تمت المشاركة بنجاح!');
        }).catch(error => {
            console.log('فشلت المشاركة:', error);
        });
    } else {
        copyPrompt();
        alert("ميزة المشاركة غير مدعومة في متصفحك. تم نسخ الأمر إلى الحافظة بدلاً من ذلك.");
    }
}

window.onload = toggleFields;