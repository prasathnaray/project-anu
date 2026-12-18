const client = require('../utils/conn');
const path = require('path');
const { uploadAsset, signAsset } = require('../utils/storageAdapter');

const isAdmin = (requester) => [99, 101, 102].includes(Number(requester.role));
const canRead = (requester) => [99, 101, 102, 103].includes(Number(requester.role));
const ASSET_BUCKET = process.env.MINDSPARK_ASSET_BUCKET || process.env.BUCKET_NAME || 'question-images';

const safePathPart = (value) => String(value || 'unknown').replace(/[^a-zA-Z0-9._-]/g, '_');

const hydrateAssetValue = async (value, key = '') => {
    if (Array.isArray(value)) return Promise.all(value.map((item) => hydrateAssetValue(item)));
    if (value && typeof value === 'object') {
        const output = {};
        for (const [childKey, child] of Object.entries(value)) {
            const isUrlField = typeof child === 'string' && ['url', 'image_url', 'public_url'].includes(childKey);
            const isStorageReference = isUrlField && (
                /supabase\.co\/storage\/v1\/object\//.test(child)
                || child.startsWith('projectanu/')
                || child.startsWith('question-images/')
            );
            if (isStorageReference) output[`${childKey}_storage_path`] = child;
            output[childKey] = await hydrateAssetValue(child, childKey);
        }
        return output;
    }
    if (typeof value !== 'string' || !['url', 'image_url', 'public_url'].includes(key)) return value;
    const isStorageReference = /supabase\.co\/storage\/v1\/object\//.test(value)
        || value.startsWith('projectanu/')
        || value.startsWith('question-images/');
    return isStorageReference ? signAsset(value, { defaultSourceBucket: ASSET_BUCKET }) : value;
};

const hydrateQuestion = async (row) => ({
    ...row,
    assets: await hydrateAssetValue(row.assets),
    options: await hydrateAssetValue(row.options),
    metadata: await hydrateAssetValue(row.metadata)
});

const UFC_CERTIFICATE_ID = '24d9e2c4-42b0-4133-b801-d8cace4600f5';

const UFC_ANATOMICAL_PLANES_MINDSPARK_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'MATCHING',
        prompt: 'Drag and drop the correct anatomical planes',
        options: [
            { key: 'A', value: '1', text: 'Transverse Plane' },
            { key: 'B', value: '2', text: 'Coronal Plane' },
            { key: 'C', value: '3', text: 'Sagittal Plane' },
        ],
        correct_answer: {
            answer: 'Transverse Plane, Coronal Plane, Sagittal Plane',
            matches: ['Transverse Plane', 'Coronal Plane', 'Sagittal Plane'],
        },
        feedback_correct: 'All three anatomical planes have been placed accurately.\nYour selections correctly correspond to the transverse, coronal, and sagittal planes shown in the image.',
        feedback_wrong: 'None of the planes are matched correctly.\nYour selections did not match the transverse, coronal, and sagittal planes shown in the image.',
        metadata: {
            feedback_cases: {
                case1: 'All three anatomical planes have been placed accurately.\nYour selections correctly correspond to the transverse, coronal, and sagittal planes shown in the image.',
                case2: 'You’ve placed one plane correctly, but two labels are incorrect. Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes.',
                case3: 'Some of the planes are matched correctly, Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes',
                case4: 'None of the planes are matched correctly.\nYour selections did not match the transverse, coronal, and sagittal planes shown in the image.',
            },
            feedback_wrong_cases: {
                case2: 'You’ve placed one plane correctly, but two labels are incorrect. Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes.',
                case3: 'Some of the planes are matched correctly, Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes',
                case4: 'None of the planes are matched correctly.\nYour selections did not match the transverse, coronal, and sagittal planes shown in the image.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'MATCHING',
        prompt: 'Match the given anatomical planes of the spine using a drag-and-drop activity.',
        options: [
            { key: 'A', value: '1', text: 'Transverse plane' },
            { key: 'B', value: '2', text: 'Coronal plane' },
            { key: 'C', value: '3', text: 'Sagittal plane' },
        ],
        correct_answer: {
            answer: 'Transverse plane, Coronal plane, Sagittal plane',
            matches: ['Transverse plane', 'Coronal plane', 'Sagittal plane'],
        },
        feedback_correct: 'Excellent! You have correctly matched all the planes.',
        feedback_wrong: 'Oops! None of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes.',
        metadata: {
            feedback_cases: {
                case1: 'Excellent! You have correctly matched all the planes.',
                case2: 'Oops! Some of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes',
                case3: 'Some of the planes are matched correctly. Review the annotated reference to identify the mismatched planes and clearly understand anatomical planes.',
                case4: 'Oops! None of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes.',
            },
            feedback_wrong_cases: {
                case2: 'Oops! Some of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes',
                case3: 'Some of the planes are matched correctly. Review the annotated reference to identify the mismatched planes and clearly understand anatomical planes.',
                case4: 'Oops! None of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'MCQ',
        prompt: 'Identify the view represented by this probe placement.',
        options: [
            { key: 'A', value: '1', text: 'Coronal' },
            { key: 'B', value: '2', text: 'Sagittal' },
            { key: 'C', value: '3', text: 'Transverse' },
        ],
        correct_answer: {
            key: 'A',
            value: 'Coronal',
            answer: 'A. Coronal',
        },
        feedback_correct: 'The selected anatomical plane correctly corresponds to the transducer placement and represents the coronal plane.',
        feedback_wrong: 'The selected anatomical plane does not correspond to this transducer placement.',
        metadata: {
            feedback_cases: {
                case1: 'The selected anatomical plane correctly corresponds to the transducer placement and represents the coronal plane.',
                case2: 'The selected anatomical plane does not correspond to this transducer placement.',
            },
            feedback_wrong_cases: {
                case2: 'The selected anatomical plane does not correspond to this transducer placement.',
            },
        },
    },
];

const UFC_TYPES_OF_PROBE_MINDSPARK_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'MCQ',
        prompt: 'Which probe is most commonly used for routine obstetric scanning?',
        options: [
            { key: 'A', value: '1', text: 'Linear probe' },
            { key: 'B', value: '2', text: 'Curvilinear probe' },
            { key: 'C', value: '3', text: 'Phased array probe' },
            { key: 'D', value: '4', text: 'Endocavitary probe' },
        ],
        correct_answer: {
            key: 'B',
            value: 'Curvilinear probe',
            answer: 'B. Curvilinear probe',
        },
        feedback_correct: 'Correct! The curvilinear probe provides a wider field of view with good penetration, making it ideal for obstetric imaging.',
        feedback_wrong: 'Not quite. Routine obstetric scans require deeper penetration and a wide field of view, which is best provided by a curvilinear probe.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! The curvilinear probe provides a wider field of view with good penetration, making it ideal for obstetric imaging.',
                case2: 'Not quite. Routine obstetric scans require deeper penetration and a wide field of view, which is best provided by a curvilinear probe.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'MCQ',
        prompt: 'Which probe is most appropriate for vascular imaging and the evaluation of superficial structures?',
        options: [
            { key: 'A', value: '1', text: 'Curvilinear probe' },
            { key: 'B', value: '2', text: 'Phased array probe' },
            { key: 'C', value: '3', text: 'Linear probe' },
            { key: 'D', value: '4', text: 'Transesophageal probe' },
        ],
        correct_answer: {
            key: 'C',
            value: 'Linear probe',
            answer: 'C. Linear probe',
        },
        feedback_correct: 'Correct! Linear probes are suitable for vascular imaging and operate at higher frequencies, providing better imaging of superficial structures.',
        feedback_wrong: 'Incorrect! Superficial structures require high-frequency imaging with better resolution, which is provided by a linear probe.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! Linear probes are suitable for vascular imaging and operate at higher frequencies, providing better imaging of superficial structures.',
                case2: 'Incorrect! Superficial structures require high-frequency imaging with better resolution, which is provided by a linear probe.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'MCQ',
        prompt: 'Which probe is commonly used for early pregnancy imaging?',
        options: [
            { key: 'A', value: '1', text: 'Linear probe' },
            { key: 'B', value: '2', text: 'Endocavitary probe' },
            { key: 'C', value: '3', text: 'Phased array probe' },
            { key: 'D', value: '4', text: 'Curvilinear probe' },
        ],
        correct_answer: {
            key: 'B',
            value: 'Endocavitary probe',
            answer: 'B. Endocavitary probe',
        },
        feedback_correct: 'Correct! Endocavitary probes are specially designed for early pregnancy examination',
        feedback_wrong: 'Incorrect! Early pregnancy imaging requires an endocavitary probe',
        metadata: {
            feedback_cases: {
                case1: 'Correct! Endocavitary probes are specially designed for early pregnancy examination',
                case2: 'Incorrect! Early pregnancy imaging requires an endocavitary probe',
            },
        },
    },
];

const UFC_PROBE_ORIENTATION_MINDSPARK_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'type1',
        prompt: 'Identify the correct notch marker in the ultrasound image.',
        options: [
            {
                key: 'A',
                value: '1',
                text: 'Image A',
                image_url: 'https://drive.google.com/thumbnail?id=1Tb7u_aRbb7iaJ97vU93oJmufOGiJLUU3&sz=w1000',
                image_alt: 'PO 1.JPG',
                drive_url: 'https://drive.google.com/file/d/1Tb7u_aRbb7iaJ97vU93oJmufOGiJLUU3/view?usp=drive_link',
            },
            {
                key: 'B',
                value: '2',
                text: 'Image B',
                image_url: 'https://drive.google.com/thumbnail?id=1faNTyJWGGIb6mp5O8C8JOiAucHE6xl25&sz=w1000',
                image_alt: 'PO 2.jpg',
                drive_url: 'https://drive.google.com/file/d/1faNTyJWGGIb6mp5O8C8JOiAucHE6xl25/view?usp=drive_link',
            },
            {
                key: 'C',
                value: '3',
                text: 'Image C',
                image_url: 'https://drive.google.com/thumbnail?id=14jO-NOjiK3v8m_c1NP8xU1r-p7j5RjfT&sz=w1000',
                image_alt: 'PO 3.jpg',
                drive_url: 'https://drive.google.com/file/d/14jO-NOjiK3v8m_c1NP8xU1r-p7j5RjfT/view?usp=drive_link',
            },
            {
                key: 'D',
                value: '4',
                text: 'Image D',
                image_url: 'https://drive.google.com/thumbnail?id=19OsCJ8AdfNUvxxUdqtmdz-9r7tfvMRlE&sz=w1000',
                image_alt: 'PO 4.jpg',
                drive_url: 'https://drive.google.com/file/d/19OsCJ8AdfNUvxxUdqtmdz-9r7tfvMRlE/view?usp=drive_link',
            },
        ],
        correct_answer: {
            key: 'B',
            value: 'Image B',
            answer: 'Image B',
        },
        feedback_correct: 'Good! You have identified the image with the correct notch marker',
        feedback_wrong: 'Incorrect! You have selected the image with an incorrect notch marker.',
        metadata: {
            feedback_cases: {
                case1: 'Good! You have identified the image with the correct notch marker',
                case2: 'Incorrect! You have selected the image with an incorrect notch marker.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'MATCHING',
        prompt: 'Identify the given probe orientation and drop the correct option',
        options: [
            { key: 'A', value: '1', text: 'Coronal' },
            { key: 'B', value: '2', text: 'Sagittal' },
            { key: 'C', value: '3', text: 'Transverse' },
        ],
        correct_answer: {
            answer: '',
        },
        feedback_correct: 'Good job! You correctly identified the plane.',
        feedback_wrong: 'That’s not correct!',
        metadata: {
            feedback_cases: {
                case1: 'Good job! You correctly identified the plane.',
                case2: 'That’s not correct!',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'MCQ',
        prompt: 'Identify the direction the notch is pointing when the probe is in the transverse orientation, as shown.',
        options: [
            { key: 'A', value: '1', text: 'Maternal head' },
            { key: 'B', value: '2', text: 'Maternal right' },
            { key: 'C', value: '3', text: 'Maternal Left' },
        ],
        correct_answer: {
            key: 'B',
            value: 'Maternal Right',
            answer: 'b. Maternal Right',
        },
        feedback_correct: 'Correct!\nThe notch is oriented toward the maternal right in the transverse plane',
        feedback_wrong: 'Incorrect!\nThe notch is actually pointing toward the maternal right in this transverse view.',
        metadata: {
            feedback_cases: {
                case1: 'Correct!\nThe notch is oriented toward the maternal right in the transverse plane',
                case2: 'Incorrect!\nThe notch is actually pointing toward the maternal right in this transverse view.',
            },
        },
    },
];

const UFC_ECHO_DOSE_TRUE_FALSE_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'TRUE_FALSE',
        prompt: 'The notch marker on the ultrasound probe should always correspond to the orientation marker displayed on the ultrasound screen.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'A',
            value: 'True',
            answer: 'True',
        },
        feedback_correct: 'Correct! The probe notch must align with the on-screen orientation marker to maintain proper anatomical direction.',
        feedback_wrong: 'Incorrect! The probe notch and screen marker should correspond to ensure correct image orientation.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! The probe notch must align with the on-screen orientation marker to maintain proper anatomical direction.',
                case2: 'Incorrect! The probe notch and screen marker should correspond to ensure correct image orientation.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'TRUE_FALSE',
        prompt: 'In a transverse abdominal scan, the probe notch is typically directed toward the patient’s head.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'B',
            value: 'False',
            answer: 'False',
        },
        feedback_correct: 'Correct! In a transverse scan, the probe notch is usually directed toward the patient’s right side.',
        feedback_wrong: 'Incorrect! In a transverse view, the notch typically points toward the patient’s right, not the head.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! In a transverse scan, the probe notch is usually directed toward the patient’s right side.',
                case2: 'Incorrect! In a transverse view, the notch typically points toward the patient’s right, not the head.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'TRUE_FALSE',
        prompt: 'In a sagittal scan, the probe notch is generally directed toward the patient’s head.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'A',
            value: 'True',
            answer: 'True',
        },
        feedback_correct: 'Correct! In sagittal orientation, the probe notch usually points toward the patient’s head.',
        feedback_wrong: 'Incorrect! In sagittal scans, the notch is typically directed toward the head to maintain proper superior–inferior orientation.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! In sagittal orientation, the probe notch usually points toward the patient’s head.',
                case2: 'Incorrect! In sagittal scans, the notch is typically directed toward the head to maintain proper superior–inferior orientation.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 4,
        question_type: 'TRUE_FALSE',
        prompt: 'Changing the probe orientation does not affect image direction.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'B',
            value: 'False',
            answer: 'False',
        },
        feedback_correct: 'Correct! Probe orientation directly affects image direction, and the notch marker must be considered.',
        feedback_wrong: 'Incorrect! Probe orientation and notch marker position directly influence image direction.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! Probe orientation directly affects image direction, and the notch marker must be considered.',
                case2: 'Incorrect! Probe orientation and notch marker position directly influence image direction.',
            },
        },
    },
];

const UFC_KNOBOLOGY_FUNCTION_OF_KNOBS_MINDSPARK_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'MCQ',
        prompt: 'Which part of the ultrasound machine displays the ultrasound image?',
        options: [
            { key: 'A', value: '1', text: 'Control panel' },
            { key: 'B', value: '2', text: 'Monitor' },
            { key: 'C', value: '3', text: 'Probe holder' },
            { key: 'D', value: '4', text: 'CPU' },
        ],
        correct_answer: {
            key: 'B',
            value: 'Monitor',
            answer: 'B. Monitor',
        },
        feedback_correct: 'Correct! The monitor displays the real-time ultrasound image for interpretation.',
        feedback_wrong: 'Not correct! The monitor is the visual output screen where the ultrasound image appears.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! The monitor displays the real-time ultrasound image for interpretation.',
                case2: 'Not correct! The monitor is the visual output screen where the ultrasound image appears.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'MCQ',
        prompt: 'Which component is used to transmit and receive ultrasound waves?',
        options: [
            { key: 'A', value: '1', text: 'Keyboard' },
            { key: 'B', value: '2', text: 'Transducer (Probe)' },
            { key: 'C', value: '3', text: 'Trackball' },
            { key: 'D', value: '4', text: 'Printer' },
        ],
        correct_answer: {
            key: 'B',
            value: 'Transducer (Probe)',
            answer: 'B. Transducer (Probe)',
        },
        feedback_correct: 'Excellent! The transducer (probe) converts electrical energy into sound waves and receives returning echoes.',
        feedback_wrong: 'Incorrect! Only the probe sends and receives ultrasound waves.',
        metadata: {
            feedback_cases: {
                case1: 'Excellent! The transducer (probe) converts electrical energy into sound waves and receives returning echoes.',
                case2: 'Incorrect! Only the probe sends and receives ultrasound waves.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'MCQ',
        prompt: 'Where is the probe connected to the machine?',
        options: [
            { key: 'A', value: '1', text: 'Power switch' },
            { key: 'B', value: '2', text: 'USB port' },
            { key: 'C', value: '3', text: 'Probe connector port' },
            { key: 'D', value: '4', text: 'Probe holder' },
        ],
        correct_answer: {
            key: 'C',
            value: 'Probe connector port',
            answer: 'C. Probe connector port',
        },
        feedback_correct: 'Well done! The probe is connected to the probe connector port located on the console.',
        feedback_wrong: 'Not correct! The probe must be attached to the designated probe connector port.',
        metadata: {
            feedback_cases: {
                case1: 'Well done! The probe is connected to the probe connector port located on the console.',
                case2: 'Not correct! The probe must be attached to the designated probe connector port.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 4,
        question_type: 'MCQ',
        prompt: 'Which part is used to store the probe safely when not in use?',
        options: [
            { key: 'A', value: '1', text: 'Monitor stand' },
            { key: 'B', value: '2', text: 'Probe holder' },
            { key: 'C', value: '3', text: 'CPU' },
            { key: 'D', value: '4', text: 'Probe connector' },
        ],
        correct_answer: {
            key: 'B',
            value: 'Probe holder',
            answer: 'B. Probe holder',
        },
        feedback_correct: 'Correct! The probe holder keeps the transducer secure and prevents damage.',
        feedback_wrong: 'Incorrect! The probe holder is specifically designed to hold the transducer safely.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! The probe holder keeps the transducer secure and prevents damage.',
                case2: 'Incorrect! The probe holder is specifically designed to hold the transducer safely.',
            },
        },
    },
];

const UFC_KNOBOLOGY_IMAGING_MODES_TRUE_FALSE_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'TRUE_FALSE',
        prompt: 'B-mode produces a two-dimensional grayscale image of anatomy.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'A',
            value: 'True',
            answer: 'True',
        },
        feedback_correct: 'Correct! B-mode (Brightness mode) displays a 2D grayscale image representing tissue structures.',
        feedback_wrong: 'Incorrect! B-mode is the standard 2D imaging mode used to visualize anatomical structures.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! B-mode (Brightness mode) displays a 2D grayscale image representing tissue structures.',
                case2: 'Incorrect! B-mode is the standard 2D imaging mode used to visualize anatomical structures.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'TRUE_FALSE',
        prompt: 'Color Doppler is used to measure tissue density.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'B',
            value: 'False',
            answer: 'False',
        },
        feedback_correct: 'Correct! Color Doppler evaluates blood flow direction and velocity, not tissue density.',
        feedback_wrong: 'Incorrect! Color Doppler assesses blood flow, not tissue characteristics like density.',
        metadata: {
            feedback_cases: {
                case1: 'Correct! Color Doppler evaluates blood flow direction and velocity, not tissue density.',
                case2: 'Incorrect! Color Doppler assesses blood flow, not tissue characteristics like density.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'TRUE_FALSE',
        prompt: 'M-mode is primarily used to assess motion over time, especially in cardiac imaging.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'A',
            value: 'True',
            answer: 'True',
        },
        feedback_correct: 'Well done! M-mode records motion along a single scan line over time, making it useful in echocardiography.',
        feedback_wrong: 'Not correct! M-mode is specifically designed to evaluate motion, particularly cardiac structures.',
        metadata: {
            feedback_cases: {
                case1: 'Well done! M-mode records motion along a single scan line over time, making it useful in echocardiography.',
                case2: 'Not correct! M-mode is specifically designed to evaluate motion, particularly cardiac structures.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 4,
        question_type: 'TRUE_FALSE',
        prompt: 'Spectral Doppler displays blood flow velocity as a waveform over time.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'A',
            value: 'True',
            answer: 'True',
        },
        feedback_correct: 'Excellent! Spectral Doppler shows a graphical waveform representing velocity versus time.',
        feedback_wrong: 'Not quite! Spectral Doppler provides a velocity-time waveform, not just color information.',
        metadata: {
            feedback_cases: {
                case1: 'Excellent! Spectral Doppler shows a graphical waveform representing velocity versus time.',
                case2: 'Not quite! Spectral Doppler provides a velocity-time waveform, not just color information.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 5,
        question_type: 'TRUE_FALSE',
        prompt: '3D ultrasound imaging does not provide volume data.',
        options: [
            { key: 'A', value: 'true', text: 'True' },
            { key: 'B', value: 'false', text: 'False' },
        ],
        correct_answer: {
            key: 'B',
            value: 'False',
            answer: 'False',
        },
        feedback_correct: 'Great job! 3D imaging reconstructs volume data to create a three-dimensional representation.',
        feedback_wrong: 'Not correct! 3D ultrasound generates volumetric images rather than just flat 2D slices.',
        metadata: {
            feedback_cases: {
                case1: 'Great job! 3D imaging reconstructs volume data to create a three-dimensional representation.',
                case2: 'Not correct! 3D ultrasound generates volumetric images rather than just flat 2D slices.',
            },
        },
    },
];

const UFC_MORPHOLOGY_SECTOR_ORIENTATION_MINDSPARK_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'type1',
        prompt: 'How is an image created on the ultrasound monitor?',
        options: [
            {
                key: 'A',
                value: '1',
                text: 'Option A',
                image_url: 'https://drive.google.com/thumbnail?id=1dVuMZHnpWcibBnS8XeqK5-b9cbrL-C5P&sz=w1000',
                image_alt: 'OptionA.png',
                drive_url: 'https://drive.google.com/file/d/1dVuMZHnpWcibBnS8XeqK5-b9cbrL-C5P/view?usp=sharing',
            },
            {
                key: 'B',
                value: '2',
                text: 'Option B',
                image_url: 'https://drive.google.com/thumbnail?id=1qKx2JE5fsMCbQAjmZJlREnJ4D5E0tKmG&sz=w1000',
                image_alt: 'OptionB.png',
                drive_url: 'https://drive.google.com/file/d/1qKx2JE5fsMCbQAjmZJlREnJ4D5E0tKmG/view?usp=sharing',
            },
            {
                key: 'C',
                value: '3',
                text: 'Option C',
                image_url: 'https://drive.google.com/thumbnail?id=1PmfIWwoJdecM-gntjvGl9WrQ3pJ-x3sL&sz=w1000',
                image_alt: 'OptionC.png',
                drive_url: 'https://drive.google.com/file/d/1PmfIWwoJdecM-gntjvGl9WrQ3pJ-x3sL/view?usp=sharing',
            },
            {
                key: 'D',
                value: '4',
                text: 'Option D',
                image_url: 'https://drive.google.com/thumbnail?id=1nz0e9ojIaXpMZR4mpZAQI3Kt35FD4tO0&sz=w1000',
                image_alt: 'OptionD.png',
                drive_url: 'https://drive.google.com/file/d/1nz0e9ojIaXpMZR4mpZAQI3Kt35FD4tO0/view?usp=sharing',
            },
        ],
        correct_answer: {
            key: 'A',
            value: 'Option A',
            answer: 'option A',
        },
        feedback_correct: 'Correct! You found the right sector image.',
        feedback_wrong: 'Incorrect! The image you have selected is not the appropriate sector orientation image.',
        assets: [],
        metadata: {
            feedback_cases: {
                case1: 'Correct! You found the right sector image.',
                case2: 'Incorrect! The image you have selected is not the appropriate sector orientation image.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'MCQ',
        prompt: 'Tap on the sides(A, B, C, D), which indicate the left side of the patient in the given Ultrasound sector image',
        options: [
            { key: 'A', value: '1', text: 'A' },
            { key: 'B', value: '2', text: 'B' },
            { key: 'C', value: '3', text: 'C' },
            { key: 'D', value: '4', text: 'D' },
        ],
        correct_answer: {
            answer: '',
        },
        feedback_correct: 'Good! You appropriately identified the left side of the patient.',
        feedback_wrong: 'Incorrect! The selected side is not the appropriate patient’s left side.',
        assets: [
            {
                type: 'image',
                source: 'question_image',
                name: 'Qn2.png',
                alt: 'Qn2.png',
                url: 'https://drive.google.com/thumbnail?id=1D3JlSmX0h6PSm22gLcropB_JXZaEwOuf&sz=w1000',
                drive_url: 'https://drive.google.com/file/d/1D3JlSmX0h6PSm22gLcropB_JXZaEwOuf/view?usp=sharing',
            },
        ],
        metadata: {
            feedback_cases: {
                case1: 'Good! You appropriately identified the left side of the patient.',
                case2: 'Incorrect! The selected side is not the appropriate patient’s left side.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'MCQ',
        prompt: 'If a structure is located close to the transducer, on which side of the ultrasound image will it appear?',
        options: [
            { key: 'A', value: '1', text: 'Bottom of the screen' },
            { key: 'B', value: '2', text: 'Right side of the screen' },
            { key: 'C', value: '3', text: 'Top of the screen' },
            { key: 'D', value: '4', text: 'Left side of the screen' },
        ],
        correct_answer: {
            key: 'C',
            value: 'Top of the screen',
            answer: 'C Top of the screen',
        },
        feedback_correct: 'Correct! You have selected the right answer.',
        feedback_wrong: 'Incorrect! The answer is Top of the screen.',
        assets: [],
        metadata: {
            feedback_cases: {
                case1: 'Correct! You have selected the right answer.',
                case2: 'Incorrect! The answer is Top of the screen.',
            },
        },
    },
];

const UFC_MORPHOLOGY_3D_TO_2D_SCANNING_MINDSPARK_QUESTIONS = [1, 2, 3].map((questionNo) => ({
    mindspark_no: 1,
    question_no: questionNo,
    question_type: 'type1',
    prompt: 'Identify and obtain the short-axis 2D cross-sectional view of the structures that matches the reference image.',
    options: [],
    correct_answer: {
        answer: 'Short-axis 2D cross-sectional view',
    },
    feedback_correct: 'Good job! You have accurately obtained the appropriate 2D image.',
    feedback_wrong: 'Oops! You were unable to position the probe accurately and identify the corresponding 2D image.',
    assets: [],
    metadata: {
        feedback_cases: {
            case1: 'Good job! You have accurately obtained the appropriate 2D image.',
            case2: 'Oops! You were unable to position the probe accurately and identify the corresponding 2D image.',
        },
    },
}));

const buildDriveImageOption = (key, value, imageAlt, driveId) => ({
    key,
    value,
    text: `Option ${key}`,
    image_url: `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`,
    image_alt: imageAlt,
    drive_url: `https://drive.google.com/file/d/${driveId}/view?usp=sharing`,
});

const UFC_MORPHOLOGY_2D_TO_3D_PICTURE_PICK_MINDSPARK_QUESTIONS = [
    {
        mindspark_no: 1,
        question_no: 1,
        question_type: 'type1',
        prompt: 'Predict the 2D image obtained when the given 3D object is scanned in the transverse orientation.',
        options: [
            buildDriveImageOption('A', '1', 'ProbeOption1.png', '1wCEIsotw6Q3x5QPqDr1GjvG0lhmCfELB'),
            buildDriveImageOption('B', '2', 'ProbeOption2.png', '18vwajHVVTsoCp-gWUK-SROOfJFz_kWnY'),
            buildDriveImageOption('C', '3', 'ProbeOption3.png', '10R_-S1DNfdnOzAXIqdyL-Xddtez5jXJl'),
            buildDriveImageOption('D', '4', 'ProbeOption4.png', '18ILvc9Kz-l7E_dgVikdqf4vT2Dz5w3Mr'),
        ],
        correct_answer: {
            key: 'A',
            value: 'Option A',
            answer: 'A',
        },
        feedback_correct: 'Good! You have correctly identified the correct image.',
        feedback_wrong: 'Not quite! You have selected the wrong image.',
        assets: [],
        metadata: {
            feedback_cases: {
                case1: 'Good! You have correctly identified the correct image.',
                case2: 'Not quite! You have selected the wrong image.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 2,
        question_type: 'type1',
        prompt: 'What 2D image is obtained when the given 3D object is scanned in the sagittal orientation?',
        options: [
            buildDriveImageOption('A', '1', 'ProbeOption1.png', '1M2VIwtwlrGGKgbQcXqbZlC4AV852ZPwD'),
            buildDriveImageOption('B', '2', 'ProbeOption2.png', '1zriXB6M0jgYLlTHeNBJ2fm58ibCsMPdV'),
            buildDriveImageOption('C', '3', 'ProbeOption5.png', '1hH2ZI5MGwpZ5txJOZS2AM9FvnJ52h5MY'),
            buildDriveImageOption('D', '4', 'ProbeOption4.png', '1Yj-3M856Cr8HQYeGIuQWk67_bfKkNVNd'),
        ],
        correct_answer: {
            key: 'C',
            value: 'Option C',
            answer: 'C',
        },
        feedback_correct: 'Excellent! You selected the right option.',
        feedback_wrong: 'Not correct! The image you have selected is wrong.',
        assets: [],
        metadata: {
            feedback_cases: {
                case1: 'Excellent! You selected the right option.',
                case2: 'Not correct! The image you have selected is wrong.',
            },
        },
    },
    {
        mindspark_no: 1,
        question_no: 3,
        question_type: 'type1',
        prompt: 'Identify the 2D image produced when the given 3D object is scanned in the coronal orientation.',
        options: [
            buildDriveImageOption('A', '1', 'ProbeOption6.png', '17IocrINu6glTjnXshUyStwn3SCvXmu6W'),
            buildDriveImageOption('B', '2', 'ProbeOption7.png', '1FYKj59Py05f79B2bt_BV9YK6474v3ROX'),
            buildDriveImageOption('C', '3', 'ProbeOption8.png', '1vFn7anx1Te0dJZH1TSp1Hc__uqiRcBs8'),
            buildDriveImageOption('D', '4', 'ProbeOption2.png', '1juilJWUwtSpD0Mqd3UWrZh_NEyf41QIH'),
        ],
        correct_answer: {
            key: 'A',
            value: 'Option A',
            answer: 'A',
        },
        feedback_correct: 'Good job! The selection image is correct.',
        feedback_wrong: 'Not correct! The option you have selected is incorrect.',
        assets: [],
        metadata: {
            feedback_cases: {
                case1: 'Good job! The selection image is correct.',
                case2: 'Not correct! The option you have selected is incorrect.',
            },
        },
    },
];

const isInUfcModuleScope = (rRow, targetModule) => {
    if (!rRow) return false;
    const moduleText = [rRow.module_name, rRow.unit_name, rRow.course_name]
        .map((v) => String(v || '').trim().toLowerCase());
    return moduleText.includes(targetModule) && (
        rRow.certificate_id === UFC_CERTIFICATE_ID || moduleText.includes(targetModule)
    );
};

const isInUfcProbeMovementsScope = (rRow) => {
    if (!rRow) return false;
    const moduleText = [rRow.module_name, rRow.unit_name, rRow.course_name]
        .map((v) => String(v || '').trim().toLowerCase());
    return rRow.certificate_id === UFC_CERTIFICATE_ID || moduleText.includes('probe movements');
};

const isUfcAnatomicalPlanesMindSparkResource = (rRow) => {
    if (!isInUfcProbeMovementsScope(rRow)) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return [
        'mind sparks - anatomical plane - quiz',
        'mindsparks - anatomical plane - quiz',
        'mindsparks - drag & drop',
    ].includes(name) || (
        (topic.includes('anatom') || name.includes('anatomical plane'))
        && (name.includes('mind spark') || name.includes('mindspark'))
    );
};

const isUfcTypesOfProbeMindSparkResource = (rRow) => {
    if (!isInUfcProbeMovementsScope(rRow)) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === 'types of probe' && (
        name === 'mind sparks - quiz'
        || name === 'mindsparks - quiz'
        || ((name.includes('mind spark') || name.includes('mindspark')) && name.includes('quiz'))
    );
};

const isUfcProbeOrientationMindSparkResource = (rRow) => {
    if (!isInUfcProbeMovementsScope(rRow)) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === 'probe orientation' && (
        name === 'mind sparks - picture pick'
        || name === 'mindsparks - picture pick'
        || ((name.includes('mind spark') || name.includes('mindspark')) && name.includes('picture pick'))
    );
};

const isUfcEchoDoseTrueFalseResource = (rRow) => {
    if (!isInUfcProbeMovementsScope(rRow)) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === 'echo dose' && (
        [
            'true or false - probe orientation',
            'true / false',
            'true/false',
        ].includes(name) || (name.includes('true') && name.includes('false'))
    );
};

const isUfcKnobologyFunctionOfKnobsMindSparkResource = (rRow) => {
    if (!isInUfcModuleScope(rRow, 'knobology')) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === 'function of the knobs' && (
        [
            'mind sparks - quiz',
            'mindsparks - quiz',
            'mind sparks - us machine - quiz',
        ].includes(name) || ((name.includes('mind spark') || name.includes('mindspark')) && name.includes('quiz'))
    );
};

const isUfcKnobologyImagingModesTrueFalseResource = (rRow) => {
    if (!isInUfcModuleScope(rRow, 'knobology')) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === 'imaging modes' && (
        [
            'mindsparks - true / false',
            'mind sparks - true / false',
            'mindsparks - true/false',
            'mindsparks - imaging modes - true / false',
        ].includes(name) || (
            (name.includes('mind spark') || name.includes('mindspark'))
            && name.includes('true')
            && name.includes('false')
        )
    );
};

const isUfcMorphologySectorOrientationMindSparkResource = (rRow) => {
    if (!isInUfcModuleScope(rRow, 'morphology')) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    const isSectorTopic = topic.includes('image formation') && topic.includes('sector orientation');
    return isSectorTopic && (
        [
            'mind sparks - mcqs',
            'mind sparks - mcq',
            'mindsparks - mcqs',
            'mindsparks - mcq',
            'mind sparks - quiz',
            'mindsparks - quiz',
        ].includes(name) || (
            (name.includes('mind spark') || name.includes('mindspark'))
            && (name.includes('mcq') || name.includes('quiz'))
        )
    );
};

const isUfcMorphology3dTo2dScanningMindSparkResource = (rRow) => {
    if (!isInUfcModuleScope(rRow, 'morphology')) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === '3d to 2d imaging' && (
        ['mind sparks - scanning', 'mindsparks - scanning'].includes(name)
        || ((name.includes('mind spark') || name.includes('mindspark')) && name.includes('scanning'))
    );
};

const isUfcMorphology2dTo3dPicturePickMindSparkResource = (rRow) => {
    if (!isInUfcModuleScope(rRow, 'morphology')) return false;

    const name = String(rRow.resource_name || '').trim().toLowerCase();
    const topic = String(rRow.resource_topic || '').trim().toLowerCase();
    return topic === '2d to 3d imaging' && (
        ['mind sparks - picture pick', 'mindsparks - picture pick'].includes(name)
        || ((name.includes('mind spark') || name.includes('mindspark')) && name.includes('picture pick'))
    );
};

const getUfcProbeMovementsFallbackQuestions = (rRow) => {
    if (isUfcAnatomicalPlanesMindSparkResource(rRow)) return UFC_ANATOMICAL_PLANES_MINDSPARK_QUESTIONS;
    if (isUfcTypesOfProbeMindSparkResource(rRow)) return UFC_TYPES_OF_PROBE_MINDSPARK_QUESTIONS;
    if (isUfcProbeOrientationMindSparkResource(rRow)) return UFC_PROBE_ORIENTATION_MINDSPARK_QUESTIONS;
    if (isUfcEchoDoseTrueFalseResource(rRow)) return UFC_ECHO_DOSE_TRUE_FALSE_QUESTIONS;
    if (isUfcKnobologyFunctionOfKnobsMindSparkResource(rRow)) return UFC_KNOBOLOGY_FUNCTION_OF_KNOBS_MINDSPARK_QUESTIONS;
    if (isUfcKnobologyImagingModesTrueFalseResource(rRow)) return UFC_KNOBOLOGY_IMAGING_MODES_TRUE_FALSE_QUESTIONS;
    if (isUfcMorphologySectorOrientationMindSparkResource(rRow)) return UFC_MORPHOLOGY_SECTOR_ORIENTATION_MINDSPARK_QUESTIONS;
    if (isUfcMorphology3dTo2dScanningMindSparkResource(rRow)) return UFC_MORPHOLOGY_3D_TO_2D_SCANNING_MINDSPARK_QUESTIONS;
    if (isUfcMorphology2dTo3dPicturePickMindSparkResource(rRow)) return UFC_MORPHOLOGY_2D_TO_3D_PICTURE_PICK_MINDSPARK_QUESTIONS;
    return null;
};

const upsertUfcMindSparkQuestions = async (questions, resourceFilterSql, moduleName = 'probe movements') => {
    for (const q of questions) {
        await client.query(
            `INSERT INTO public.mind_spark_questions
                (resource_id, mindspark_no, question_no, question_type, prompt, options,
                 correct_answer, feedback_correct, feedback_wrong, metadata, assets, is_active, updated_at)
             SELECT DISTINCT
                rd.resource_id,
                $2::integer,
                $3::integer,
                $4::varchar(50),
                $5::text,
                $6::jsonb,
                $7::jsonb,
                $8::text,
                $9::text,
                $10::jsonb,
                $12::jsonb,
                true,
                now()
             FROM public.resource_data rd
             LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
             WHERE (
                lm.certificate_id = $1::uuid
                OR lower(trim(coalesce(lm.unit_name, ''))) = $11
                OR lower(trim(coalesce(lm.module_name, ''))) = $11
                OR lower(trim(coalesce(lm.course_name, ''))) = $11
             )
               AND (
                lower(trim(coalesce(lm.unit_name, ''))) = $11
                OR lower(trim(coalesce(lm.module_name, ''))) = $11
                OR lower(trim(coalesce(lm.course_name, ''))) = $11
               )
               AND (${resourceFilterSql})
             ON CONFLICT (resource_id, mindspark_no, question_no)
             DO UPDATE SET
                question_type = EXCLUDED.question_type,
                prompt = EXCLUDED.prompt,
                options = EXCLUDED.options,
                correct_answer = EXCLUDED.correct_answer,
                feedback_correct = EXCLUDED.feedback_correct,
                feedback_wrong = EXCLUDED.feedback_wrong,
                metadata = EXCLUDED.metadata,
                assets = EXCLUDED.assets,
                is_active = true,
                updated_at = now()`,
            [
                UFC_CERTIFICATE_ID,
                q.mindspark_no,
                q.question_no,
                q.question_type,
                q.prompt,
                JSON.stringify(q.options),
                JSON.stringify(q.correct_answer),
                q.feedback_correct,
                q.feedback_wrong,
                JSON.stringify(q.metadata),
                moduleName,
                JSON.stringify(q.assets || []),
            ]
        );
    }
};

const ensureMindSparkQuestionsTable = async () => {
    await client.query(`
        CREATE TABLE IF NOT EXISTS public.mind_spark_questions (
            question_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            resource_id uuid NOT NULL,
            mindspark_no integer NOT NULL DEFAULT 1,
            question_no integer NOT NULL,
            question_type character varying(50) NOT NULL DEFAULT 'MCQ',
            prompt text NOT NULL,
            options jsonb NOT NULL DEFAULT '[]'::jsonb,
            correct_answer jsonb NOT NULL,
            feedback_correct text,
            feedback_wrong text,
            assets jsonb NOT NULL DEFAULT '[]'::jsonb,
            metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
            is_active boolean NOT NULL DEFAULT true,
            created_by character varying(100),
            created_at timestamp without time zone DEFAULT now(),
            updated_at timestamp without time zone DEFAULT now()
        );

        UPDATE public.mind_spark_questions
        SET mindspark_no = 1
        WHERE mindspark_no IS NULL;

        ALTER TABLE public.mind_spark_questions
            ALTER COLUMN mindspark_no SET DEFAULT 1;

        ALTER TABLE public.mind_spark_questions
            ALTER COLUMN mindspark_no SET NOT NULL;

        CREATE UNIQUE INDEX IF NOT EXISTS idx_mind_spark_questions_unique_question
            ON public.mind_spark_questions(resource_id, mindspark_no, question_no);

        CREATE INDEX IF NOT EXISTS idx_mind_spark_questions_resource_id
            ON public.mind_spark_questions(resource_id);

        CREATE INDEX IF NOT EXISTS idx_mind_spark_questions_active
            ON public.mind_spark_questions(is_active);

        DELETE FROM public.mind_spark_questions WHERE question_no BETWEEN 11 AND 15 AND question_type <> 'measurement';

        INSERT INTO public.mind_spark_questions
            (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, is_active, updated_at)
        VALUES
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 1, 'type1',
             'Which image shows the biparietal diameter measurement plane with the thalami, arrow sign, midline falx, and cavum septi pellucidi visible?',
             '[{"key":"A","value":"1","text":"Only A"},{"key":"B","value":"2","text":"Both A & D"},{"key":"C","value":"3","text":"Only C"},{"key":"D","value":"4","text":"Both A & C"}]'::jsonb,
             '{"key":"C","value":"Only C","answer":"C. (Only C)"}'::jsonb,
             'You correctly identified the BPD measurement plane, which shows the thalami, arrow sign, midline falx, and cavum septi pellucidi, consistent with the transthalamic view.',
             'The selected image does not correspond to the transthalamic plane. Ensure the thalami, CSP, arrow sign, and midline falx are clearly visualized for accurate BPD measurement.',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 2, 'type1',
             'Which image shows the midline falx, arrow sign, thalami, and CSP essential for BPD measurement?',
             '[{"key":"A","value":"1","text":"Only B"},{"key":"B","value":"2","text":"Both B & D"},{"key":"C","value":"3","text":"Only D"},{"key":"D","value":"4","text":"Both B & C"}]'::jsonb,
             '{"key":"B","value":"Both B & D","answer":"B. (Both B & D)"}'::jsonb,
             'Correct! You selected the transthalamic images, which show the midline falx, thalami, arrow sign, and cavum septi pellucidi, essential landmarks for BPD measurement.',
             'Incorrect. B & D are the correct images with all the key landmarks.',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 3, 'type1',
             'Which of the following images corresponds to the transthalamic section without visualization of the cerebellum or orbits?',
             '[{"key":"A","value":"1","text":"Both B & C"},{"key":"B","value":"2","text":"Both B & A"},{"key":"C","value":"3","text":"Only A"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
             '{"key":"A","value":"Both B & C","answer":"A. Both B & C"}'::jsonb,
             'Correct! You chose the transthalamic section showing the thalami, arrow sign, midline falx and CSP, while excluding the cerebellum and orbits.',
             'Incorrect! Images B and C actually show the correct transthalamic plane with visible thalami, arrow sign, falx and CSP, and without cerebellum or orbits.',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 4, 'type1',
             'Select the correct image for BPD measurement.',
             '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
             '{"key":"B","value":"B","answer":"B"}'::jsonb,
             'Excellent! You chose the correct transthalamic image suitable for BPD measurement where thalami and CSP are seen clearly.',
             'The selected image corresponds to a transventricular plane. Remember, the BPD is measured in the transthalamic section showing falx, arrow sign, thalami and CSP.',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 5, 'type1',
             'Select the correct image for HC measurement',
             '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
             '{"key":"C","value":"C","answer":"C"}'::jsonb,
             'Correct! You identified the appropriate image for HC measurement - a symmetrical transthalamic plane with the midline falx, arrow sign, thalami and CSP in view.',
             'Incorrect. The chosen image is not suitable for HC measurement.',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 6, 'type1',
             'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
             '[]'::jsonb,
             '{"answer":"Transthalamic plane frame","timeframe":"Transthalamic plane","expected_timeframe":"Transthalamic plane"}'::jsonb,
             'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
             'Incorrect freeze! The frozen frame lacks one or more key landmarks',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 7, 'type1',
             'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
             '[]'::jsonb,
             '{"answer":"Transthalamic plane frame","timeframe":"Transthalamic plane","expected_timeframe":"Transthalamic plane"}'::jsonb,
             'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
             'Incorrect freeze! The frozen frame lacks one or more key landmarks',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 8, 'type1',
             'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
             '[]'::jsonb,
             '{"answer":"Transthalamic plane frame","timeframe":"Transthalamic plane","expected_timeframe":"Transthalamic plane"}'::jsonb,
             'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
             'Incorrect freeze! The frozen frame lacks one or more key landmarks',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 9, 'type1',
             'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
             '[]'::jsonb,
             '{"answer":"Transthalamic plane frame","timeframe":"Transthalamic plane","expected_timeframe":"Transthalamic plane"}'::jsonb,
             'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
             'Incorrect freeze! The frozen frame lacks one or more key landmarks',
             true, now()),
            ('e196c6db-dc0b-4ebd-93b2-10a2125188e5', 1, 10, 'type1',
             'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
             '[]'::jsonb,
             '{"answer":"Transthalamic plane frame","timeframe":"Transthalamic plane","expected_timeframe":"Transthalamic plane"}'::jsonb,
             'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
             'Incorrect freeze! The frozen frame lacks one or more key landmarks',
             true, now())
        ON CONFLICT (resource_id, mindspark_no, question_no)
        DO UPDATE SET
            prompt = EXCLUDED.prompt,
            options = EXCLUDED.options,
            correct_answer = EXCLUDED.correct_answer,
            feedback_correct = EXCLUDED.feedback_correct,
            feedback_wrong = EXCLUDED.feedback_wrong,
            is_active = true,
            updated_at = now();

        DO $$
        DECLARE
            ac_res RECORD;
        BEGIN
            FOR ac_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdominal%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%ac%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%find%image%'
                    OR s.question_type = 'type1'
                    OR (
                        lower(trim(coalesce(rd.resource_type, ''))) IN ('interpret', 'image interpretation')
                        AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%find%'
                    )
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, is_active, updated_at)
                VALUES
                    (ac_res.resource_id, 1, 1, 'type1',
                     'Which among the given planes are used to measure AC?',
                     '[{"key":"A","value":"1","text":"Both A & C"},{"key":"B","value":"2","text":"Both B & D"},{"key":"C","value":"3","text":"Only C"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
                     '{"key":"A","value":"Both A & C","answer":"A. (Both A & C)"}'::jsonb,
                     'Well done! A and C represent the correct transverse abdominal planes for AC measurement.',
                     'Incorrect! Both A and C show the standard AC measurement view with symmetrical appearance and correct landmarks.',
                     true, now()),
                    (ac_res.resource_id, 1, 2, 'type1',
                     'Choose the correct option for measuring AC',
                     '[{"key":"A","value":"1","text":"Both A & D"},{"key":"B","value":"2","text":"Only B"},{"key":"C","value":"3","text":"Both B & D"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
                     '{"key":"B","value":"Only B","answer":"B. (Only B)"}'::jsonb,
                     'Perfect! You accurately selected image B — it displays the proper transverse view for measuring the fetal abdominal circumference.',
                     'Incorrect! The selected image does not represent the correct AC measurement plane. If they select None of the above: Your selection is incorrect. The correct AC plane present in B.',
                     true, now()),
                    (ac_res.resource_id, 1, 3, 'type1',
                     'Select among the given planes are used to measure AC?',
                     '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
                     '{"key":"C","value":"C","answer":"C"}'::jsonb,
                     'Well done! You identified the correct AC measurement plane that includes the stomach bubble, portal vein, ribs and cross-section of the spine.',
                     'The selected image does not represent the proper AC plane.',
                     true, now()),
                    (ac_res.resource_id, 1, 4, 'type1',
                     'Which among the given planes are used to measure AC?',
                     '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
                     '{"key":"D","value":"D","answer":"D"}'::jsonb,
                     'Good job! You correctly identified D as the AC measurement plane with the appropriate fetal abdominal landmarks.',
                     'The chosen plane is incorrect. The AC plane should include the fetal stomach and spine in a true transverse circular section of the abdomen.',
                     true, now()),
                    (ac_res.resource_id, 1, 5, 'type1',
                     'Select the correct planes for AC measurement',
                     '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
                     '{"key":"D","value":"D","answer":"D"}'::jsonb,
                     'Great work! You selected D — the correct plane for AC measurement that includes the stomach bubble and spine in a circular section.',
                     'The chosen plane is not correct.',
                     true, now()),
                    (ac_res.resource_id, 1, 6, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
                     '[]'::jsonb,
                     '{"answer":"Transabdominal plane frame","timeframe":"Transabdominal plane","expected_timeframe":"Transabdominal plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (ac_res.resource_id, 1, 7, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
                     '[]'::jsonb,
                     '{"answer":"Transabdominal plane frame","timeframe":"Transabdominal plane","expected_timeframe":"Transabdominal plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (ac_res.resource_id, 1, 8, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
                     '[]'::jsonb,
                     '{"answer":"Transabdominal plane frame","timeframe":"Transabdominal plane","expected_timeframe":"Transabdominal plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (ac_res.resource_id, 1, 9, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
                     '[]'::jsonb,
                     '{"answer":"Transabdominal plane frame","timeframe":"Transabdominal plane","expected_timeframe":"Transabdominal plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (ac_res.resource_id, 1, 10, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
                     '[]'::jsonb,
                     '{"answer":"Transabdominal plane frame","timeframe":"Transabdominal plane","expected_timeframe":"Transabdominal plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = ac_res.resource_id AND question_no >= 11;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            fl_res RECORD;
        BEGIN
            FOR fl_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.course_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%femoral%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%find%image%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%freeze%'
                    OR s.question_type = 'type1'
                    OR (
                        lower(trim(coalesce(rd.resource_type, ''))) IN ('interpret', 'image interpretation')
                        AND (
                            lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%find%'
                            OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%freeze%'
                        )
                    )
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%ac%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, is_active, updated_at)
                VALUES
                    (fl_res.resource_id, 1, 1, 'type1',
                     'Select the correct planes for the Femur Length measurement',
                     '[{"key":"A","value":"1","text":"Both A & B"},{"key":"B","value":"2","text":"A, B & D"},{"key":"C","value":"3","text":"Both B & D"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
                     '{"key":"A","value":"Both A & B","answer":"a.  Both A & B"}'::jsonb,
                     'Correct! The selected planes show the femur in proper orientation for measurement.',
                     'Not correct! Both A and B are the correct femur diaphysis.',
                     true, now()),
                    (fl_res.resource_id, 1, 2, 'type1',
                     'Select the correct planes for Femur Length(FL) measurement',
                     '[{"key":"A","value":"1","text":"Both A & D"},{"key":"B","value":"2","text":"A, B & D"},{"key":"C","value":"3","text":"A, B & C"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
                     '{"key":"C","value":"A, B & C","answer":"c. A, B & C"}'::jsonb,
                     'Great! You selected all correct FL planes, clearly depicting the long axis of the femur suitable for accurate biometry.',
                     'Incorrect. A, B & C images represent the proper femur orientation.',
                     true, now()),
                    (fl_res.resource_id, 1, 3, 'type1',
                     'Select the correct planes for Femur Length(FL) measurement',
                     '[{"key":"A","value":"1","text":"Both A & C"},{"key":"B","value":"2","text":"Only D"},{"key":"C","value":"3","text":"Both C & D"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
                     '{"key":"A","value":"Both A & C","answer":"a. Both A & C"}'::jsonb,
                     'Nice work! You correctly picked the planes displaying the femur in its entirety, suitable for accurate length measurement.',
                     'Incorrect selection! Both A and C are the accurate femur diaphysis length.',
                     true, now()),
                    (fl_res.resource_id, 1, 4, 'type1',
                     'Choose the correct options that contain the correct plane for  measuring Femur Length.',
                     '[{"key":"A","value":"1","text":"Both A & D"},{"key":"B","value":"2","text":"Only C"},{"key":"C","value":"3","text":"Both C & D"},{"key":"D","value":"4","text":"None of the above"}]'::jsonb,
                     '{"key":"B","value":"Only C","answer":"B Only C"}'::jsonb,
                     'Perfect! You accurately selected the correct femur plane showing a clear and complete visualization of the femoral shaft.',
                     'Incorrect. The selected planes do not show the femur. If they select None of the above: Your selection is incorrect. The correct FL planes are present in C.',
                     true, now()),
                    (fl_res.resource_id, 1, 5, 'type1',
                     'Select the correct planes for Femur Length(FL) measurement',
                     '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
                     '{"key":"A","value":"A","answer":"A"}'::jsonb,
                     'You accurately identified the correct FL plane with full femur visualization.',
                     'Incorrect choice! The selected image does not represent the proper femur orientation.',
                     true, now()),
                    (fl_res.resource_id, 1, 6, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 7, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 8, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 9, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 10, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 11, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 12, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 13, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 14, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now()),
                    (fl_res.resource_id, 1, 15, 'type1',
                     'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                     '[]'::jsonb,
                     '{"answer":"Femur plane frame","timeframe":"Femur plane","expected_timeframe":"Femur plane"}'::jsonb,
                     'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                     'Incorrect freeze! The frozen frame lacks one or more key landmarks',
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = fl_res.resource_id AND question_no >= 16;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            bpd_annot_res RECORD;
        BEGIN
            FOR bpd_annot_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.course_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%transthalamic%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%transthalamic%'
                    OR s.question_type = 'annotation1'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%drag%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation 1%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation: drag%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%drag%'
                    OR (
                        lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%'
                        AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%label%'
                        AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%2%'
                    )
                    OR s.question_type = 'annotation1'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (bpd_annot_res.resource_id, 1, 1, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot_res.resource_id, 1, 2, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot_res.resource_id, 1, 3, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot_res.resource_id, 1, 4, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot_res.resource_id, 1, 5, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = bpd_annot_res.resource_id AND question_no >= 6;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            bpd_annot2_res RECORD;
        BEGIN
            FOR bpd_annot2_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.course_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%transthalamic%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%transthalamic%'
                    OR s.question_type = 'annotation2'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%label%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation 2%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation: label%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%label%'
                    OR s.question_type = 'annotation2'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (bpd_annot2_res.resource_id, 1, 1, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot2_res.resource_id, 1, 2, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot2_res.resource_id, 1, 3, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot2_res.resource_id, 1, 4, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now()),
                    (bpd_annot2_res.resource_id, 1, 5, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"],"answer":"Arrow Sign, Midline Falx, Thalamus, CSP, Cranium"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     E'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                     '{"expected_landmarks":["Arrow Sign","Midline Falx","Thalamus","CSP","Cranium"]}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = bpd_annot2_res.resource_id AND question_no >= 6;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            ac_annot_res RECORD;
        BEGIN
            FOR ac_annot_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdominal%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%abdominal%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%drag%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation 1%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation: drag%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%drag%'
                    OR (
                        lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%'
                        AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%label%'
                        AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%2%'
                    )
                    OR s.question_type = 'annotation1'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (ac_annot_res.resource_id, 1, 1, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot_res.resource_id, 1, 2, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot_res.resource_id, 1, 3, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot_res.resource_id, 1, 4, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot_res.resource_id, 1, 5, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = ac_annot_res.resource_id AND question_no >= 6;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            ac_annot2_res RECORD;
        BEGIN
            FOR ac_annot2_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdominal%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%abdominal%'
                    OR s.question_type = 'annotation2'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%label%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation 2%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation: label%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%label%'
                    OR s.question_type = 'annotation2'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%head%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%head%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%head%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (ac_annot2_res.resource_id, 1, 1, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot2_res.resource_id, 1, 2, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot2_res.resource_id, 1, 3, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot2_res.resource_id, 1, 4, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now()),
                    (ac_annot2_res.resource_id, 1, 5, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":5,"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"],"answer":"Rib 1, Rib 2, Stomach bubble, Spine, Portal vein"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                     '{"expected_landmarks":["Rib 1","Rib 2","Stomach bubble","Spine","Portal vein"]}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = ac_annot2_res.resource_id AND question_no >= 6;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            fl_annot_res RECORD;
        BEGIN
            FOR fl_annot_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.course_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%femoral%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%transfemoral%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%transfemoral%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%drag%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation 1%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation: drag%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%drag%'
                    OR (
                        lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%'
                        AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%label%'
                        AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%2%'
                    )
                    OR s.question_type = 'annotation1'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%ac%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (fl_annot_res.resource_id, 1, 1, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot_res.resource_id, 1, 2, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot_res.resource_id, 1, 3, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot_res.resource_id, 1, 4, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot_res.resource_id, 1, 5, 'annotation1',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = fl_annot_res.resource_id AND question_no >= 6;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            fl_annot2_res RECORD;
        BEGIN
            FOR fl_annot2_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%fl%'
                    OR lower(trim(coalesce(lm.course_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%femur%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%femoral%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%transfemoral%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%transfemoral%'
                    OR s.question_type = 'annotation2'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%label%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation 2%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation: label%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%annotation%label%'
                    OR s.question_type = 'annotation2'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%head%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%head%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%head%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%ac%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (fl_annot2_res.resource_id, 1, 1, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot2_res.resource_id, 1, 2, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot2_res.resource_id, 1, 3, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot2_res.resource_id, 1, 4, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now()),
                    (fl_annot2_res.resource_id, 1, 5, 'annotation2',
                     'Label the correct anatomical parts in the image',
                     '[]'::jsonb,
                     '{"expected_label_count":2,"expected_landmarks":["Diaphysis","Metaphysis"],"answer":"Diaphysis and Metaphysis"}'::jsonb,
                     E'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     E'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                     '{"expected_landmarks":["Diaphysis","Metaphysis"]}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = fl_annot2_res.resource_id AND question_no >= 6;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            bpd_meas_res RECORD;
        BEGIN
            FOR bpd_meas_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%bpd%'
                    OR lower(trim(coalesce(lm.course_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%head%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%transthalamic%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%transthalamic%'
                    OR s.question_type = 'measurement'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%measure%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%measure%'
                    OR s.question_type = 'measurement'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%ac%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (bpd_meas_res.resource_id, 1, 1, 'measurement',
                     'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal BPD","measurement_type":"BPD","method":"caliper"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"BPD","method":"caliper"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 2, 'measurement',
                     'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal BPD","measurement_type":"BPD","method":"caliper"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"BPD","method":"caliper"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 3, 'measurement',
                     'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal BPD","measurement_type":"BPD","method":"caliper"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"BPD","method":"caliper"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 4, 'measurement',
                     'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal BPD","measurement_type":"BPD","method":"caliper"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"BPD","method":"caliper"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 5, 'measurement',
                     'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal BPD","measurement_type":"BPD","method":"caliper"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"BPD","method":"caliper"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 6, 'measurement',
                     'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 7, 'measurement',
                     'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 8, 'measurement',
                     'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 9, 'measurement',
                     'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 10, 'measurement',
                     'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"caliper_bpd_ofd"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 11, 'measurement',
                     'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 12, 'measurement',
                     'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 13, 'measurement',
                     'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 14, 'measurement',
                     'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (bpd_meas_res.resource_id, 1, 15, 'measurement',
                     'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal HC","measurement_type":"HC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"HC","method":"ellipse"}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = bpd_meas_res.resource_id AND question_no >= 16;
            END LOOP;
        END $$;

        DO $$
        DECLARE
            ac_meas_res RECORD;
        BEGIN
            FOR ac_meas_res IN
                SELECT DISTINCT coalesce(rd.resource_id, s.resource_id) AS resource_id
                FROM public.submissions s
                FULL OUTER JOIN public.resource_data rd ON rd.resource_id = s.resource_id
                LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                WHERE (
                    lower(trim(coalesce(lm.course_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.module_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(lm.unit_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%ac%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%abdominal%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%abdomen%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%abdominal%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%transabdominal%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%transabdominal%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%measure%'
                    OR lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%measure%'
                    OR s.question_type = 'measurement'
                )
                AND coalesce(rd.resource_id, s.resource_id) IS NOT NULL
                AND coalesce(rd.resource_id, s.resource_id) <> 'e196c6db-dc0b-4ebd-93b2-10a2125188e5'::uuid
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%bpd%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(rd.resource_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.module_name, ''))) NOT ILIKE '%femur%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%fl%'
                AND lower(trim(coalesce(lm.unit_name, ''))) NOT ILIKE '%femur%'
            LOOP
                INSERT INTO public.mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options, correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
                VALUES
                    (ac_meas_res.resource_id, 1, 1, 'measurement',
                     'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 2, 'measurement',
                     'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 3, 'measurement',
                     'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 4, 'measurement',
                     'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 5, 'measurement',
                     'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     E'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                     E'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"caliper_apad_tad"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 6, 'measurement',
                     'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 7, 'measurement',
                     'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 8, 'measurement',
                     'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 9, 'measurement',
                     'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"ellipse"}'::jsonb,
                     true, now()),
                    (ac_meas_res.resource_id, 1, 10, 'measurement',
                     'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                     '[]'::jsonb,
                     '{"answer":"Normal AC","measurement_type":"AC","method":"ellipse"}'::jsonb,
                     E'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                     E'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                     '{"measurement_type":"AC","method":"ellipse"}'::jsonb,
                     true, now())
                ON CONFLICT (resource_id, mindspark_no, question_no)
                DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    metadata = EXCLUDED.metadata,
                    is_active = true,
                    updated_at = now();

                DELETE FROM public.mind_spark_questions
                WHERE resource_id = ac_meas_res.resource_id AND question_no >= 11;
            END LOOP;
        END $$;
    `);

    await upsertUfcMindSparkQuestions(
        UFC_ANATOMICAL_PLANES_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_name, ''))) IN (
            'mind sparks - anatomical plane - quiz',
            'mindsparks - anatomical plane - quiz',
            'mindsparks - drag & drop'
        )
        OR (
            (
                lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%anatom%'
                OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%anatomical plane%'
            )
            AND (
                lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
            )
        )`
    );

    await upsertUfcMindSparkQuestions(
        UFC_TYPES_OF_PROBE_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = 'types of probe'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - quiz', 'mindsparks - quiz')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%quiz%'
            )
        )`
    );

    await upsertUfcMindSparkQuestions(
        UFC_PROBE_ORIENTATION_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = 'probe orientation'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - picture pick', 'mindsparks - picture pick')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%picture pick%'
            )
        )`
    );

    await upsertUfcMindSparkQuestions(
        UFC_ECHO_DOSE_TRUE_FALSE_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = 'echo dose'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'true or false - probe orientation',
                'true / false',
                'true/false'
            )
            OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%true%false%'
        )`
    );

    await upsertUfcMindSparkQuestions(
        UFC_KNOBOLOGY_FUNCTION_OF_KNOBS_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = 'function of the knobs'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mind sparks - quiz',
                'mindsparks - quiz',
                'mind sparks - us machine - quiz'
            )
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%quiz%'
            )
        )`,
        'knobology'
    );

    await upsertUfcMindSparkQuestions(
        UFC_KNOBOLOGY_IMAGING_MODES_TRUE_FALSE_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = 'imaging modes'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mindsparks - true / false',
                'mind sparks - true / false',
                'mindsparks - true/false',
                'mindsparks - imaging modes - true / false'
            )
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%true%false%'
            )
        )`,
        'knobology'
    );

    await upsertUfcMindSparkQuestions(
        UFC_MORPHOLOGY_SECTOR_ORIENTATION_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%image formation%sector orientation%'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mind sparks - mcqs',
                'mind sparks - mcq',
                'mindsparks - mcqs',
                'mindsparks - mcq',
                'mind sparks - quiz',
                'mindsparks - quiz'
            )
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mcq%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%quiz%'
                )
            )
        )`,
        'morphology'
    );

    await upsertUfcMindSparkQuestions(
        UFC_MORPHOLOGY_3D_TO_2D_SCANNING_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = '3d to 2d imaging'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - scanning', 'mindsparks - scanning')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%scanning%'
            )
        )`,
        'morphology'
    );

    await upsertUfcMindSparkQuestions(
        UFC_MORPHOLOGY_2D_TO_3D_PICTURE_PICK_MINDSPARK_QUESTIONS,
        `lower(trim(coalesce(rd.resource_topic, ''))) = '2d to 3d imaging'
        AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - picture pick', 'mindsparks - picture pick')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%picture pick%'
            )
        )`,
        'morphology'
    );
};

const normalizeQuestion = (question) => ({
    resource_id: question.resource_id,
    mindspark_no: question.mindspark_no ?? question.mindsparkNo ?? 1,
    question_no: question.question_no ?? question.questionNo,
    question_type: question.question_type ?? question.questionType ?? 'MCQ',
    prompt: question.prompt ?? question.question_query ?? question.question ?? null,
    options: question.options ?? question.options_available ?? [],
    correct_answer: question.correct_answer ?? question.correctAnswer ?? question.answer ?? null,
    feedback_correct: question.feedback_correct ?? question.feedbackCorrect ?? null,
    feedback_wrong: question.feedback_wrong ?? question.feedbackWrong ?? null,
    assets: question.assets ?? [],
    metadata: question.metadata ?? {},
    is_active: question.is_active ?? question.isActive ?? true,
});

const createMindSparkQuestions = async (requester, payload) => {
    if (!isAdmin(requester)) {
        return {
            status: 'Unauthorized',
            code: 401,
            message: 'You do not have permission to configure Mindspark questions.'
        };
    }

    const questions = Array.isArray(payload.questions) ? payload.questions : [payload];
    const normalizedQuestions = questions.map((question) => normalizeQuestion({
        ...question,
        resource_id: question.resource_id ?? payload.resource_id,
        mindspark_no: question.mindspark_no ?? question.mindsparkNo ?? payload.mindspark_no ?? payload.mindsparkNo,
    }));

    await ensureMindSparkQuestionsTable();

    const db = await client.connect();
    try {
        await db.query('BEGIN');

        const rows = [];
        for (const question of normalizedQuestions) {
            const result = await db.query(
                `INSERT INTO mind_spark_questions
                    (resource_id, mindspark_no, question_no, question_type, prompt, options,
                     correct_answer, feedback_correct, feedback_wrong, assets, metadata, is_active, created_by, updated_at)
                 VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9, $10::jsonb, $11::jsonb, $12, $13, NOW())
                 ON CONFLICT (resource_id, mindspark_no, question_no)
                 DO UPDATE SET
                    question_type = EXCLUDED.question_type,
                    prompt = EXCLUDED.prompt,
                    options = EXCLUDED.options,
                    correct_answer = EXCLUDED.correct_answer,
                    feedback_correct = EXCLUDED.feedback_correct,
                    feedback_wrong = EXCLUDED.feedback_wrong,
                    assets = EXCLUDED.assets,
                    metadata = EXCLUDED.metadata,
                    is_active = EXCLUDED.is_active,
                    updated_at = NOW()
                 RETURNING *`,
                [
                    question.resource_id,
                    question.mindspark_no,
                    question.question_no,
                    question.question_type,
                    question.prompt,
                    JSON.stringify(question.options),
                    JSON.stringify(question.correct_answer),
                    question.feedback_correct,
                    question.feedback_wrong,
                    JSON.stringify(question.assets),
                    JSON.stringify(question.metadata),
                    question.is_active,
                    requester.user_mail,
                ]
            );
            rows.push(result.rows[0]);
        }

        await db.query('COMMIT');
        return { status: 'Success', code: 200, data: rows };
    } catch (err) {
        await db.query('ROLLBACK');
        throw err;
    } finally {
        db.release();
    }
};

const uploadMindSparkAsset = async (requester, file) => {
    if (!isAdmin(requester)) {
        return {
            status: 'Unauthorized',
            code: 401,
            message: 'You do not have permission to upload Mindspark assets.'
        };
    }

    if (!file) {
        return {
            status: 'Bad Request',
            code: 400,
            message: 'image file is required'
        };
    }

    if (!String(file.mimetype || '').startsWith('image/')) {
        return {
            status: 'Bad Request',
            code: 400,
            message: 'Only image files are allowed'
        };
    }

    const ext = path.extname(file.originalname || '') || '.png';
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    const storagePath = `mindspark/${safePathPart(requester.user_mail)}/${filename}`;
    const uploaded = await uploadAsset({
        sourceBucket: ASSET_BUCKET, objectKey: storagePath, body: file.buffer,
        contentType: file.mimetype, upsert: false
    });

    return {
        status: 'Success',
        code: 200,
        data: {
            filename,
            original_name: file.originalname,
            storage_path: uploaded.reference,
            public_url: await signAsset(uploaded.reference),
            mime_type: file.mimetype,
            size: file.size,
        }
    };
};

const normalizeHydratedMindSparkRow = (row) => {
    const qNo = Number(row.question_no);
    const prompt = String(row.prompt || '');
    const isFlAnnotation2 = (
        (row.question_type === 'annotation2' && (
            /transfemoral|femur|diaphysis|metaphysis/i.test(String(row.feedback_correct || ''))
            || /transfemoral|femur|diaphysis|metaphysis/i.test(String(row.feedback_wrong || ''))
            || /\bfl\b|femur|femoral/i.test(String(row.resource_name || ''))
            || (row.metadata && Array.isArray(row.metadata.expected_landmarks) && row.metadata.expected_landmarks.includes('Diaphysis'))
            || (row.correct_answer && /diaphysis|metaphysis/i.test(JSON.stringify(row.correct_answer)))
        ))
        || (/annotation 2|labelling|label/i.test(String(row.resource_name || '')) && /transfemoral|femur|diaphysis|metaphysis/i.test(String(row.feedback_correct || '')))
    );

    if (isFlAnnotation2 && qNo >= 1 && qNo <= 5) {
        return {
            ...row,
            question_type: 'annotation2',
            prompt: 'Label the correct anatomical parts in the image',
            options: Array.isArray(row.options) ? row.options : [],
            correct_answer: {
                expected_label_count: 2,
                expected_landmarks: ['Diaphysis', 'Metaphysis'],
                answer: 'Diaphysis and Metaphysis',
            },
            metadata: {
                ...(row.metadata || {}),
                expected_landmarks: ['Diaphysis', 'Metaphysis'],
                feedback_wrong_cases: {
                    case1: 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case2: 'Your annotations are WRONG! \nOops! Only non-essential landmarks were labelled. \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case3: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS! \nAlmost there!, You have correctly labelled the key landmarks, but have also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case4: 'Your annotations are WRONG! \nOops! You have selected the correct landmarks, but placed them in wrong positions. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case5: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case6: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but missed out on some. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case7: 'Your annotations are WRONG! \nOops! None of the key landmarks were correctly labelled and also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case8: 'Your annotations are WRONG! \nOops! The landmarks you selected are correct, but they are placed in wrong positions. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case9: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified all the correct landmarks, but some are placed in wrong positions. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case10: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified the correct landmarks, but misplaced and also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and improve your understanding. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    case11: 'Your annotations are REVIEW NEEDED \nReview needed Please review your selections. \nRefer to the annotated reference image of the transfemoral plane and try again. ',
                },
            },
            feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
            feedback_wrong: row.feedback_wrong || 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
        };
    }

    const isFlAnnotation1 = !isFlAnnotation2 && row.question_type !== 'annotation2' && (row.question_type === 'annotation1' || /anatomical parts/i.test(prompt)) && (
        /transfemoral|femur|diaphysis|metaphysis/i.test(String(row.feedback_correct || ''))
        || (row.metadata && Array.isArray(row.metadata.expected_landmarks) && row.metadata.expected_landmarks.includes('Diaphysis'))
        || (row.correct_answer && /diaphysis|metaphysis/i.test(JSON.stringify(row.correct_answer)))
    );

    if (isFlAnnotation1 && qNo >= 1 && qNo <= 5) {
        return {
            ...row,
            question_type: 'annotation1',
            prompt: 'Label the correct anatomical parts in the image',
            options: Array.isArray(row.options) ? row.options : [],
            correct_answer: {
                expected_label_count: 2,
                expected_landmarks: ['Diaphysis', 'Metaphysis'],
                answer: 'Diaphysis and Metaphysis',
            },
            metadata: {
                ...(row.metadata || {}),
                expected_landmarks: ['Diaphysis', 'Metaphysis'],
                feedback_wrong_cases: {
                    case1: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                    case2: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                    case3: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                    case4: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly and missed out on some.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                    case5: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS!\nAlmost there! You have correctly labelled all the key landmarks, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                    case6: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have correctly identified some landmarks.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                },
            },
            feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
            feedback_wrong: row.feedback_wrong || 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
        };
    }

    const isAcAnnotation2 = !isFlAnnotation1 && !isFlAnnotation2 && (
        (row.question_type === 'annotation2' && (
            /review needed/i.test(String(row.feedback_wrong || ''))
            || /abdominal|stomach|portal|rib 1/i.test(String(row.feedback_correct || ''))
            || /abdominal|stomach|portal|rib 1/i.test(String(row.feedback_wrong || ''))
            || /ac\b|abdomen|abdominal/i.test(String(row.resource_name || ''))
            || (row.metadata && Array.isArray(row.metadata.expected_landmarks) && row.metadata.expected_landmarks.includes('Rib 1'))
            || (row.correct_answer && /rib 1|stomach bubble/i.test(JSON.stringify(row.correct_answer)))
        ))
        || (/annotation 2|labelling|label/i.test(String(row.resource_name || '')) && /abdominal|stomach|portal|rib 1/i.test(String(row.feedback_correct || '')))
    );

    if (isAcAnnotation2 && qNo >= 1 && qNo <= 5) {
        return {
            ...row,
            question_type: 'annotation2',
            prompt: 'Label the correct anatomical parts in the image',
            options: Array.isArray(row.options) ? row.options : [],
            correct_answer: {
                expected_label_count: 5,
                expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
            },
            metadata: {
                ...(row.metadata || {}),
                expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                feedback_wrong_cases: {
                    case1: 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case2: 'Your annotations are WRONG! \nOops! Only non-essential landmarks were labelled. \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case3: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS! \nAlmost there! You have correctly labelled the key landmarks, but have also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    case4: 'Your annotations are WRONG! \nOops! You have selected the correct landmarks, but placed them in wrong positions. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.  ',
                    case5: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case6: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but missed out on some. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case7: 'Your annotations are WRONG! \nOops! None of the key landmarks were correctly labelled and also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case8: 'Your annotations are WRONG! \nOops! The landmarks you selected are correct, but they are placed in wrong positions. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case9: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified all the correct landmarks, but some are placed in wrong positions. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case10: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified the correct landmarks, but misplaced and also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and improve your understanding. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    case11: 'Your annotations are REVIEW NEEDED \nReview needed Please review your selections. \nRefer to the annotated reference image of the abdominal plane and try again. ',
                },
            },
            feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
            feedback_wrong: row.feedback_wrong || 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
        };
    }

    const isAcAnnotation1 = !isFlAnnotation1 && !isAcAnnotation2 && row.question_type !== 'annotation2' && (row.question_type === 'annotation1' || /anatomical parts/i.test(prompt)) && (
        /abdominal|stomach|portal|rib 1/i.test(String(row.feedback_correct || ''))
        || (row.metadata && Array.isArray(row.metadata.expected_landmarks) && row.metadata.expected_landmarks.includes('Stomach bubble'))
        || (row.correct_answer && /stomach bubble|portal vein/i.test(JSON.stringify(row.correct_answer)))
    );

    if (isAcAnnotation1 && qNo >= 1 && qNo <= 5) {
        return {
            ...row,
            question_type: 'annotation1',
            prompt: 'Label the correct anatomical parts in the image',
            options: Array.isArray(row.options) ? row.options : [],
            correct_answer: {
                expected_label_count: 5,
                expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
            },
            metadata: {
                ...(row.metadata || {}),
                expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                feedback_wrong_cases: {
                    case1: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    case2: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly, but have also included non-essential landmarks.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    case3: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly and missed out on some.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    case4: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS!\nAlmost there! You have correctly labelled all the key landmarks, but have also included non-essential landmarks.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    case5: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have correctly identified some landmarks.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                },
            },
            feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
            feedback_wrong: row.feedback_wrong || 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
        };
    }

    const isBpdAnnotation2 = !isFlAnnotation1 && !isAcAnnotation1 && !isAcAnnotation2 && (
        (row.question_type === 'annotation2' && !/abdominal|stomach|portal|rib 1/i.test(String(row.feedback_correct || '')))
        || /the arrow sign/i.test(String(row.feedback_correct || ''))
        || /the arrow sign/i.test(String(row.feedback_wrong || ''))
        || (/annotation 2|labelling|label/i.test(String(row.resource_name || '')) && /transthalamic|bpd|head/i.test(String(row.feedback_correct || '')))
    );

    if (isBpdAnnotation2 && qNo >= 1 && qNo <= 5) {
        return {
            ...row,
            question_type: 'annotation2',
            prompt: 'Label the correct anatomical parts in the image',
            options: Array.isArray(row.options) ? row.options : [],
            correct_answer: {
                expected_label_count: 5,
                expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
            },
            metadata: {
                ...(row.metadata || {}),
                expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                feedback_wrong_cases: {
                    case1: 'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case2: 'Your annotations are WRONG! \nOops! Only non-essential landmarks were labelled. \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case3: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS! \nAlmost there!You have correctly labelled the key landmarks, but have also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case4: 'Your annotations are WRONG! \nOops! You have selected the correct landmarks, but placed them in wrong positions. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case5: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case6: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but missed out on some. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case7: 'Your annotations are WRONG! \nOops! None of the key landmarks were correctly labelled and also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case8: 'Your annotations are WRONG! \nOops! The landmarks you selected are correct, but they are placed in wrong positions. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case9: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified all the correct landmarks, but some are placed in wrong positions. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case10: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified the correct landmarks, but misplaced and also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                },
            },
            feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
            feedback_wrong: row.feedback_wrong || 'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
        };
    }

    const isBpdAnnotation1 = !isFlAnnotation1 && !isAcAnnotation1 && !isBpdAnnotation2 && row.question_type !== 'annotation2' && (
        row.question_type === 'annotation1'
        || /anatomical parts/i.test(prompt)
        || (/annotation/i.test(prompt) && /transthalamic/i.test(String(row.feedback_correct || '')))
        || (row.metadata && Array.isArray(row.metadata.expected_landmarks) && row.metadata.expected_landmarks.includes('Arrow Sign'))
        || (row.feedback_correct && /transthalamic/i.test(row.feedback_correct) && /arrow sign/i.test(row.feedback_correct))
    );

    if (isBpdAnnotation1 && qNo >= 1 && qNo <= 5) {
        return {
            ...row,
            question_type: 'annotation1',
            prompt: 'Label the correct anatomical parts in the image',
            options: Array.isArray(row.options) ? row.options : [],
            correct_answer: {
                expected_label_count: 5,
                expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
            },
            metadata: {
                ...(row.metadata || {}),
                expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                feedback_wrong_cases: {
                    case1: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case2: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case3: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case4: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly and missed out on some.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case5: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS!\nAlmost there! You have correctly labelled all the key landmarks, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    case6: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have correctly identified some landmarks.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                },
            },
            feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
            feedback_wrong: row.feedback_wrong || 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
        };
    }

    const isBpdHcMeasurement = (
        (row.question_type === 'measurement' && (
            /bpd|biparietal|head circumference|ofd|ellipse|cranium|transthalamic/i.test(prompt)
            || /bpd|biparietal|head circumference|ofd|ellipse|cranium|transthalamic/i.test(String(row.feedback_correct || ''))
            || /bpd|biparietal|head circumference|ofd|ellipse|cranium|transthalamic/i.test(String(row.feedback_wrong || ''))
            || /bpd|head/i.test(String(row.resource_name || ''))
            || /measure/i.test(String(row.resource_name || ''))
        ))
        || (/measure/i.test(String(row.resource_name || '')) && !/ac|fl|femur|abdomen|abdominal/i.test(String(row.resource_name || '')))
    ) && !/abdominal|abdomen|femur|transfemoral/i.test(String(row.resource_name || '')) && !/abdominal|abdomen|femur|transfemoral/i.test(prompt);

    if (isBpdHcMeasurement && qNo >= 1 && qNo <= 15) {
        const isEllipse = /ellipse/i.test(prompt) || qNo >= 11 || /ellipse/i.test(String(row.resource_name || ''));
        const isHcCaliper = !isEllipse && (/bpd and ofd|ofd|head circumference/i.test(prompt) || (qNo >= 6 && qNo <= 10) || /how to measure hc/i.test(String(row.resource_name || '')));

        if (isEllipse) {
            return {
                ...row,
                question_type: 'measurement',
                prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                options: Array.isArray(row.options) ? row.options : [],
                correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
                metadata: {
                    ...(row.metadata || {}),
                    measurement_type: 'HC',
                    method: 'ellipse',
                    feedback_wrong_cases: {
                        case1: 'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                        case2: 'The interpretation is correct; however, the ellipse placement does not match the reference standard. \nEnsure the ellipse is positioned accurately along the outer border of the cranium to obtain a valid measurement. ',
                        case3: 'The measurement and interpretation are both incorrect. \nThe ellipse placement does not match the reference standard and is not positioned along the outer skin edge of the fetal abdomen. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                    },
                },
                feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                feedback_wrong: row.feedback_wrong || 'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
            };
        } else if (isHcCaliper) {
            return {
                ...row,
                question_type: 'measurement',
                prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                options: Array.isArray(row.options) ? row.options : [],
                correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
                metadata: {
                    ...(row.metadata || {}),
                    measurement_type: 'HC',
                    method: 'caliper_bpd_ofd',
                    feedback_wrong_cases: {
                        case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                        case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
                        case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                    },
                },
                feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                feedback_wrong: row.feedback_wrong || 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
            };
        } else {
            return {
                ...row,
                question_type: 'measurement',
                prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                options: Array.isArray(row.options) ? row.options : [],
                correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
                metadata: {
                    ...(row.metadata || {}),
                    measurement_type: 'BPD',
                    method: 'caliper',
                    feedback_wrong_cases: {
                        case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                        case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
                        case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                    },
                },
                feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                feedback_wrong: row.feedback_wrong || 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
            };
        }
    }

    const isAcMeasurement = (
        (row.question_type === 'measurement' && (
            /apad|tad|abdominal circumference|fetal abdomen/i.test(prompt)
            || /apad|tad|abdominal circumference|fetal abdomen/i.test(String(row.feedback_correct || ''))
            || /apad|tad|abdominal circumference|fetal abdomen/i.test(String(row.feedback_wrong || ''))
            || (/ac\b|abdomen|abdominal/i.test(String(row.resource_name || '')) && /measure/i.test(String(row.resource_name || '')))
        ))
        || (/measure/i.test(String(row.resource_name || '')) && /ac\b|abdomen|abdominal/i.test(String(row.resource_name || '')))
    ) && !/femur|transfemoral|fl\b|bpd|biparietal|transthalamic/i.test(String(row.resource_name || ''))
      && !/femur|transfemoral|fl\b|bpd|biparietal|transthalamic/i.test(prompt);

    if (isAcMeasurement && qNo >= 1 && qNo <= 10) {
        const isEllipse = /ellipse/i.test(prompt) || qNo >= 6 || /ellipse/i.test(String(row.resource_name || ''));
        if (isEllipse) {
            return {
                ...row,
                question_type: 'measurement',
                prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                options: Array.isArray(row.options) ? row.options : [],
                correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
                metadata: {
                    ...(row.metadata || {}),
                    measurement_type: 'AC',
                    method: 'ellipse',
                    feedback_wrong_cases: {
                        case1: 'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                        case2: 'The interpretation is correct; however, the ellipse placement does not match the reference standard. \nEnsure the ellipse is positioned along the outer skin edge of the fetal abdomen to obtain a valid measurement. ',
                        case3: 'The measurement and interpretation are both incorrect. \nThe ellipse placement does not match the reference standard and is not positioned along the outer skin edge of the fetal abdomen. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                    },
                },
                feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                feedback_wrong: row.feedback_wrong || 'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
            };
        } else {
            return {
                ...row,
                question_type: 'measurement',
                prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                options: Array.isArray(row.options) ? row.options : [],
                correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
                metadata: {
                    ...(row.metadata || {}),
                    measurement_type: 'AC',
                    method: 'caliper_apad_tad',
                    feedback_wrong_cases: {
                        case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                        case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
                        case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                    },
                },
                feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                feedback_wrong: row.feedback_wrong || 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
            };
        }
    }

    const isFl = /fl\b/i.test(prompt)
        || /femur/i.test(prompt)
        || /femoral/i.test(prompt)
        || (row.options && Array.isArray(row.options) && row.options.some(opt => typeof opt?.text === 'string' && /both a & b/i.test(opt.text)))
        || (row.feedback_correct && /femur|femoral/i.test(row.feedback_correct))
        || (row.feedback_wrong && /femur|femoral/i.test(row.feedback_wrong));

    if (isFl) {
        if (qNo === 1) {
            return {
                ...row,
                prompt: 'Select the correct planes for the Femur Length measurement',
                options: (row.options && row.options.length > 0 && !row.options[0]?.text?.includes('Both A & C')) ? row.options : [
                    { key: 'A', value: '1', text: 'Both A & B' },
                    { key: 'B', value: '2', text: 'A, B & D' },
                    { key: 'C', value: '3', text: 'Both B & D' },
                    { key: 'D', value: '4', text: 'None of the above' },
                ],
                correct_answer: { key: 'A', value: 'Both A & B', answer: 'a.  Both A & B' },
                feedback_correct: 'Correct! The selected planes show the femur in proper orientation for measurement.',
                feedback_wrong: 'Not correct! Both A and B are the correct femur diaphysis.',
            };
        }
        if (qNo === 2) {
            return {
                ...row,
                prompt: 'Select the correct planes for Femur Length(FL) measurement',
                options: (row.options && row.options.length > 0 && row.options.some(o => /both a & d/i.test(o.text))) ? row.options : [
                    { key: 'A', value: '1', text: 'Both A & D' },
                    { key: 'B', value: '2', text: 'A, B & D' },
                    { key: 'C', value: '3', text: 'A, B & C' },
                    { key: 'D', value: '4', text: 'None of the above' },
                ],
                correct_answer: { key: 'C', value: 'A, B & C', answer: 'c. A, B & C' },
                feedback_correct: 'Great! You selected all correct FL planes, clearly depicting the long axis of the femur suitable for accurate biometry.',
                feedback_wrong: 'Incorrect. A, B & C images represent the proper femur orientation.',
            };
        }
        if (qNo === 3) {
            return {
                ...row,
                prompt: 'Select the correct planes for Femur Length(FL) measurement',
                options: (row.options && row.options.length > 0 && row.options.some(o => /only d/i.test(o.text))) ? row.options : [
                    { key: 'A', value: '1', text: 'Both A & C' },
                    { key: 'B', value: '2', text: 'Only D' },
                    { key: 'C', value: '3', text: 'Both C & D' },
                    { key: 'D', value: '4', text: 'None of the above' },
                ],
                correct_answer: { key: 'A', value: 'Both A & C', answer: 'a. Both A & C' },
                feedback_correct: 'Nice work! You correctly picked the planes displaying the femur in its entirety, suitable for accurate length measurement.',
                feedback_wrong: 'Incorrect selection! Both A and C are the accurate femur diaphysis length.',
            };
        }
        if (qNo === 4) {
            return {
                ...row,
                prompt: 'Choose the correct options that contain the correct plane for  measuring Femur Length.',
                options: (row.options && row.options.length > 0 && row.options.some(o => /only c/i.test(o.text))) ? row.options : [
                    { key: 'A', value: '1', text: 'Both A & D' },
                    { key: 'B', value: '2', text: 'Only C' },
                    { key: 'C', value: '3', text: 'Both C & D' },
                    { key: 'D', value: '4', text: 'None of the above' },
                ],
                correct_answer: { key: 'B', value: 'Only C', answer: 'B Only C' },
                feedback_correct: 'Perfect! You accurately selected the correct femur plane showing a clear and complete visualization of the femoral shaft.',
                feedback_wrong: 'Incorrect. The selected planes do not show the femur. If they select None of the above: Your selection is incorrect. The correct FL planes are present in C.',
            };
        }
        if (qNo === 5) {
            return {
                ...row,
                prompt: 'Select the correct planes for Femur Length(FL) measurement',
                options: (row.options && row.options.length > 0 && row.options.length >= 4) ? row.options : [
                    { key: 'A', value: '1', text: 'A' },
                    { key: 'B', value: '2', text: 'B' },
                    { key: 'C', value: '3', text: 'C' },
                    { key: 'D', value: '4', text: 'D' },
                ],
                correct_answer: { key: 'A', value: 'A', answer: 'A' },
                feedback_correct: 'You accurately identified the correct FL plane with full femur visualization.',
                feedback_wrong: 'Incorrect choice! The selected image does not represent the proper femur orientation.',
            };
        }
    }

    const isAc = !isFl && (
        /ac\b/i.test(prompt)
        || /transabdominal/i.test(prompt)
        || /abdomen/i.test(prompt)
        || /abdominal/i.test(prompt)
        || /planes are used to measure/i.test(prompt)
        || /measuring ac/i.test(prompt)
        || /planes for ac measurement/i.test(prompt)
        || (row.options && Array.isArray(row.options) && row.options.some(opt => typeof opt?.text === 'string' && /both a & c/i.test(opt.text)))
        || (row.correct_answer && typeof row.correct_answer === 'object' && /transabdominal/i.test(JSON.stringify(row.correct_answer)))
    );

    if (isAc) {
        if (qNo === 1) {
            return {
                ...row,
                prompt: 'Which among the given planes are used to measure AC?',
                options: (row.options && row.options.length > 0 && !row.options[0]?.text?.includes('Only A')) ? row.options : [
                    { key: 'A', value: '1', text: 'Both A & C' },
                    { key: 'B', value: '2', text: 'Both B & D' },
                    { key: 'C', value: '3', text: 'Only C' },
                    { key: 'D', value: '4', text: 'None of the above' },
                ],
                correct_answer: { key: 'A', value: 'Both A & C', answer: 'A. (Both A & C)' },
                feedback_correct: 'Well done! A and C represent the correct transverse abdominal planes for AC measurement.',
                feedback_wrong: 'Incorrect! Both A and C show the standard AC measurement view with symmetrical appearance and correct landmarks.',
            };
        }
        if (qNo === 2) {
            return {
                ...row,
                prompt: 'Choose the correct option for measuring AC',
                options: (row.options && row.options.length > 0 && !row.options[0]?.text?.includes('Only B')) ? row.options : [
                    { key: 'A', value: '1', text: 'Both A & D' },
                    { key: 'B', value: '2', text: 'Only B' },
                    { key: 'C', value: '3', text: 'Both B & D' },
                    { key: 'D', value: '4', text: 'None of the above' },
                ],
                correct_answer: { key: 'B', value: 'Only B', answer: 'B. (Only B)' },
                feedback_correct: 'Perfect! You accurately selected image B — it displays the proper transverse view for measuring the fetal abdominal circumference.',
                feedback_wrong: 'Incorrect! The selected image does not represent the correct AC measurement plane. If they select None of the above: Your selection is incorrect. The correct AC plane present in B.',
            };
        }
        if (qNo === 3) {
            return {
                ...row,
                prompt: 'Select among the given planes are used to measure AC?',
                options: (row.options && row.options.length > 0 && !row.options[0]?.text?.includes('Both B & C')) ? row.options : [
                    { key: 'A', value: '1', text: 'A' },
                    { key: 'B', value: '2', text: 'B' },
                    { key: 'C', value: '3', text: 'C' },
                    { key: 'D', value: '4', text: 'D' },
                ],
                correct_answer: { key: 'C', value: 'C', answer: 'C' },
                feedback_correct: 'Well done! You identified the correct AC measurement plane that includes the stomach bubble, portal vein, ribs and cross-section of the spine.',
                feedback_wrong: 'The selected image does not represent the proper AC plane.',
            };
        }
        if (qNo === 4) {
            return {
                ...row,
                prompt: 'Which among the given planes are used to measure AC?',
                options: (row.options && row.options.length > 0) ? row.options : [
                    { key: 'A', value: '1', text: 'A' },
                    { key: 'B', value: '2', text: 'B' },
                    { key: 'C', value: '3', text: 'C' },
                    { key: 'D', value: '4', text: 'D' },
                ],
                correct_answer: { key: 'D', value: 'D', answer: 'D' },
                feedback_correct: 'Good job! You correctly identified D as the AC measurement plane with the appropriate fetal abdominal landmarks.',
                feedback_wrong: 'The chosen plane is incorrect. The AC plane should include the fetal stomach and spine in a true transverse circular section of the abdomen.',
            };
        }
        if (qNo === 5) {
            return {
                ...row,
                prompt: 'Select the correct planes for AC measurement',
                options: (row.options && row.options.length > 0) ? row.options : [
                    { key: 'A', value: '1', text: 'A' },
                    { key: 'B', value: '2', text: 'B' },
                    { key: 'C', value: '3', text: 'C' },
                    { key: 'D', value: '4', text: 'D' },
                ],
                correct_answer: { key: 'D', value: 'D', answer: 'D' },
                feedback_correct: 'Great work! You selected D — the correct plane for AC measurement that includes the stomach bubble and spine in a circular section.',
                feedback_wrong: 'The chosen plane is not correct.',
            };
        }
    }

    if (qNo === 4 && (/bpd/i.test(prompt) || /transthalamic/i.test(prompt) || (!isAc && !isFl && row.question_type === 'type1' && !/ac/i.test(prompt)))) {
        return {
            ...row,
            correct_answer: { key: 'B', value: 'B', answer: 'B' },
            feedback_correct: 'Excellent! You chose the correct transthalamic image suitable for BPD measurement where thalami and CSP are seen clearly.',
            feedback_wrong: 'The selected image corresponds to a transventricular plane. Remember, the BPD is measured in the transthalamic section showing falx, arrow sign, thalami and CSP.',
        };
    }
    if ((qNo >= 6 && qNo <= 10) || (qNo >= 11 && qNo <= 15)) {
        if (isFl) {
            return {
                ...row,
                prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
                correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
                feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
                feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
            };
        }
        if (isAc) {
            return {
                ...row,
                prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
                correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
                feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
                feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
            };
        }
        return {
            ...row,
            prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
            correct_answer: (row.correct_answer && row.correct_answer.answer) ? row.correct_answer : { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
            feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
            feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
        };
    }
    return row;
};

const getMindSparkQuestions = async (requester, { resource_id, mindspark_no, include_inactive }) => {
    if (!canRead(requester)) {
        return {
            status: 'Unauthorized',
            code: 401,
            message: 'You do not have permission to view Mindspark questions.'
        };
    }

    await ensureMindSparkQuestionsTable();

    const conditions = ['resource_id = $1'];
    const values = [resource_id];

    if (mindspark_no !== undefined && mindspark_no !== null && mindspark_no !== '') {
        values.push(mindspark_no);
        conditions.push(`mindspark_no = $${values.length}`);
    }

    if (!include_inactive) {
        conditions.push('is_active = TRUE');
    }

    const result = await client.query(
        `SELECT *
         FROM mind_spark_questions
         WHERE ${conditions.join(' AND ')}
         ORDER BY mindspark_no ASC NULLS LAST, question_no ASC, created_at ASC`,
        values
    );

    const hydratedRows = await Promise.all(result.rows.map(hydrateQuestion));
    const filteredHydrated = hydratedRows.filter(r => !(Number(r.question_no) >= 11 && Number(r.question_no) <= 15 && r.question_type !== 'measurement'));
    const normalizedRows = filteredHydrated.map(normalizeHydratedMindSparkRow);

    if (normalizedRows.length === 0 && resource_id) {
        try {
            const resCheck = await client.query(
                `SELECT rd.resource_id, rd.resource_name, rd.resource_topic, lm.certificate_id, lm.module_name, lm.unit_name, lm.course_name
                 FROM public.resource_data rd
                 LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
                 WHERE rd.resource_id = $1
                 LIMIT 1`,
                [resource_id]
            );
            const rRow = resCheck.rows[0];
            const ufcFallback = getUfcProbeMovementsFallbackQuestions(rRow);
            if (ufcFallback) {
                const syntheticQuestions = ufcFallback.map((q) => ({
                    resource_id,
                    ...q,
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }
            const isBpdAnnotRes = rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('drag')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation 1')
                || (
                    String(rRow.resource_name || '').toLowerCase().includes('annotation')
                    && !String(rRow.resource_name || '').toLowerCase().includes('label')
                    && !String(rRow.resource_name || '').toLowerCase().includes('2')
                )
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('bpd')
                || String(rRow.resource_topic || '').toLowerCase().includes('bpd')
                || String(rRow.module_name || '').toLowerCase().includes('bpd')
                || String(rRow.unit_name || '').toLowerCase().includes('bpd')
                || String(rRow.course_name || '').toLowerCase().includes('bpd')
                || String(rRow.resource_name || '').toLowerCase().includes('head')
                || String(rRow.resource_topic || '').toLowerCase().includes('head')
                || String(rRow.module_name || '').toLowerCase().includes('head')
                || String(rRow.unit_name || '').toLowerCase().includes('head')
                || String(rRow.course_name || '').toLowerCase().includes('head')
                || String(rRow.resource_name || '').toLowerCase().includes('transthalamic')
                || String(rRow.resource_topic || '').toLowerCase().includes('transthalamic')
            );
            const isFlAnnot2Res = rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('label')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation 2')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation: label')
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('fl')
                || String(rRow.resource_topic || '').toLowerCase().includes('fl')
                || String(rRow.module_name || '').toLowerCase().includes('fl')
                || String(rRow.unit_name || '').toLowerCase().includes('fl')
                || String(rRow.course_name || '').toLowerCase().includes('fl')
                || String(rRow.resource_name || '').toLowerCase().includes('femur')
                || String(rRow.resource_topic || '').toLowerCase().includes('femur')
                || String(rRow.module_name || '').toLowerCase().includes('femur')
                || String(rRow.unit_name || '').toLowerCase().includes('femur')
                || String(rRow.course_name || '').toLowerCase().includes('femur')
                || String(rRow.resource_name || '').toLowerCase().includes('femoral')
                || String(rRow.resource_topic || '').toLowerCase().includes('femoral')
                || String(rRow.resource_name || '').toLowerCase().includes('transfemoral')
                || String(rRow.resource_topic || '').toLowerCase().includes('transfemoral')
            );
            if (isFlAnnot2Res) {
                const syntheticQuestions = [1, 2, 3, 4, 5].map(qNo => ({
                    resource_id,
                    mindspark_no: 1,
                    question_no: qNo,
                    question_type: 'annotation2',
                    prompt: 'Label the correct anatomical parts in the image',
                    options: [],
                    correct_answer: {
                        expected_label_count: 2,
                        expected_landmarks: ['Diaphysis', 'Metaphysis'],
                        answer: 'Diaphysis and Metaphysis',
                    },
                    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    feedback_wrong: 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
                    metadata: {
                        expected_landmarks: ['Diaphysis', 'Metaphysis'],
                    },
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            const isFlAnnotRes = !isFlAnnot2Res && rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('drag')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation 1')
                || (
                    String(rRow.resource_name || '').toLowerCase().includes('annotation')
                    && !String(rRow.resource_name || '').toLowerCase().includes('label')
                    && !String(rRow.resource_name || '').toLowerCase().includes('2')
                )
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('fl')
                || String(rRow.resource_topic || '').toLowerCase().includes('fl')
                || String(rRow.module_name || '').toLowerCase().includes('fl')
                || String(rRow.unit_name || '').toLowerCase().includes('fl')
                || String(rRow.course_name || '').toLowerCase().includes('fl')
                || String(rRow.resource_name || '').toLowerCase().includes('femur')
                || String(rRow.resource_topic || '').toLowerCase().includes('femur')
                || String(rRow.module_name || '').toLowerCase().includes('femur')
                || String(rRow.unit_name || '').toLowerCase().includes('femur')
                || String(rRow.course_name || '').toLowerCase().includes('femur')
                || String(rRow.resource_name || '').toLowerCase().includes('femoral')
                || String(rRow.resource_topic || '').toLowerCase().includes('femoral')
                || String(rRow.resource_name || '').toLowerCase().includes('transfemoral')
                || String(rRow.resource_topic || '').toLowerCase().includes('transfemoral')
            );
            if (isFlAnnotRes) {
                const syntheticQuestions = [1, 2, 3, 4, 5].map(qNo => ({
                    resource_id,
                    mindspark_no: 1,
                    question_no: qNo,
                    question_type: 'annotation1',
                    prompt: 'Label the correct anatomical parts in the image',
                    options: [],
                    correct_answer: {
                        expected_label_count: 2,
                        expected_landmarks: ['Diaphysis', 'Metaphysis'],
                        answer: 'Diaphysis and Metaphysis',
                    },
                    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
                    feedback_wrong: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
                    metadata: {
                        expected_landmarks: ['Diaphysis', 'Metaphysis'],
                    },
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            const isAcAnnotRes = !isFlAnnotRes && rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('drag')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation 1')
                || (
                    String(rRow.resource_name || '').toLowerCase().includes('annotation')
                    && !String(rRow.resource_name || '').toLowerCase().includes('label')
                    && !String(rRow.resource_name || '').toLowerCase().includes('2')
                )
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('ac')
                || String(rRow.resource_topic || '').toLowerCase().includes('ac')
                || String(rRow.module_name || '').toLowerCase().includes('ac')
                || String(rRow.unit_name || '').toLowerCase().includes('ac')
                || String(rRow.course_name || '').toLowerCase().includes('ac')
                || String(rRow.resource_name || '').toLowerCase().includes('abdomen')
                || String(rRow.resource_topic || '').toLowerCase().includes('abdomen')
                || String(rRow.module_name || '').toLowerCase().includes('abdomen')
                || String(rRow.unit_name || '').toLowerCase().includes('abdomen')
                || String(rRow.course_name || '').toLowerCase().includes('abdomen')
                || String(rRow.resource_name || '').toLowerCase().includes('abdominal')
                || String(rRow.resource_topic || '').toLowerCase().includes('abdominal')
            );
            if (isAcAnnotRes) {
                const syntheticQuestions = [1, 2, 3, 4, 5].map(qNo => ({
                    resource_id,
                    mindspark_no: 1,
                    question_no: qNo,
                    question_type: 'annotation1',
                    prompt: 'Label the correct anatomical parts in the image',
                    options: [],
                    correct_answer: {
                        expected_label_count: 5,
                        expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                        answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
                    },
                    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    feedback_wrong: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
                    metadata: {
                        expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                    },
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            const isAcAnnot2Res = rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('label')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation 2')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation: label')
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('ac')
                || String(rRow.resource_topic || '').toLowerCase().includes('ac')
                || String(rRow.module_name || '').toLowerCase().includes('ac')
                || String(rRow.unit_name || '').toLowerCase().includes('ac')
                || String(rRow.course_name || '').toLowerCase().includes('ac')
                || String(rRow.resource_name || '').toLowerCase().includes('abdomen')
                || String(rRow.resource_topic || '').toLowerCase().includes('abdomen')
                || String(rRow.module_name || '').toLowerCase().includes('abdomen')
                || String(rRow.unit_name || '').toLowerCase().includes('abdomen')
                || String(rRow.course_name || '').toLowerCase().includes('abdomen')
                || String(rRow.resource_name || '').toLowerCase().includes('abdominal')
                || String(rRow.resource_topic || '').toLowerCase().includes('abdominal')
            );
            if (isAcAnnot2Res) {
                const syntheticQuestions = [1, 2, 3, 4, 5].map(qNo => ({
                    resource_id,
                    mindspark_no: 1,
                    question_no: qNo,
                    question_type: 'annotation2',
                    prompt: 'Label the correct anatomical parts in the image',
                    options: [],
                    correct_answer: {
                        expected_label_count: 5,
                        expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                        answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
                    },
                    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    feedback_wrong: 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
                    metadata: {
                        expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
                    },
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            const isBpdAnnot2Res = !isAcAnnot2Res && rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('label')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation 2')
                || String(rRow.resource_name || '').toLowerCase().includes('annotation: label')
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('bpd')
                || String(rRow.resource_topic || '').toLowerCase().includes('bpd')
                || String(rRow.module_name || '').toLowerCase().includes('bpd')
                || String(rRow.unit_name || '').toLowerCase().includes('bpd')
                || String(rRow.course_name || '').toLowerCase().includes('bpd')
                || String(rRow.resource_name || '').toLowerCase().includes('head')
                || String(rRow.resource_topic || '').toLowerCase().includes('head')
                || String(rRow.module_name || '').toLowerCase().includes('head')
                || String(rRow.unit_name || '').toLowerCase().includes('head')
                || String(rRow.course_name || '').toLowerCase().includes('head')
                || String(rRow.resource_name || '').toLowerCase().includes('transthalamic')
                || String(rRow.resource_topic || '').toLowerCase().includes('transthalamic')
            );
            if (isBpdAnnot2Res) {
                const syntheticQuestions = [1, 2, 3, 4, 5].map(qNo => ({
                    resource_id,
                    mindspark_no: 1,
                    question_no: qNo,
                    question_type: 'annotation2',
                    prompt: 'Label the correct anatomical parts in the image',
                    options: [],
                    correct_answer: {
                        expected_label_count: 5,
                        expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                        answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
                    },
                    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    feedback_wrong: 'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    metadata: {
                        expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                    },
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            if (isBpdAnnotRes) {
                const syntheticQuestions = [1, 2, 3, 4, 5].map(qNo => ({
                    resource_id,
                    mindspark_no: 1,
                    question_no: qNo,
                    question_type: 'annotation1',
                    prompt: 'Label the correct anatomical parts in the image',
                    options: [],
                    correct_answer: {
                        expected_label_count: 5,
                        expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                        answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
                    },
                    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    feedback_wrong: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
                    metadata: {
                        expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
                    },
                    assets: [],
                    is_active: true,
                }));
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            const isBpdHcMeasurementRes = rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('measure')
                || String(rRow.resource_topic || '').toLowerCase().includes('measure')
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('bpd')
                || String(rRow.resource_name || '').toLowerCase().includes('hc')
                || String(rRow.resource_topic || '').toLowerCase().includes('bpd')
                || String(rRow.resource_topic || '').toLowerCase().includes('head')
                || String(rRow.module_name || '').toLowerCase().includes('bpd')
                || String(rRow.unit_name || '').toLowerCase().includes('bpd')
                || String(rRow.course_name || '').toLowerCase().includes('bpd')
            ) && !String(rRow.resource_name || '').toLowerCase().includes('ac')
              && !String(rRow.resource_name || '').toLowerCase().includes('fl');

            if (isBpdHcMeasurementRes) {
                const syntheticQuestions = Array.from({ length: 15 }, (_, i) => {
                    const qNo = i + 1;
                    if (qNo >= 11) {
                        return {
                            resource_id,
                            mindspark_no: 1,
                            question_no: qNo,
                            question_type: 'measurement',
                            prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                            options: [],
                            correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
                            feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
                            feedback_wrong: 'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                            metadata: {
                                measurement_type: 'HC',
                                method: 'ellipse',
                                feedback_wrong_cases: {
                                    case1: 'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
                                    case2: 'The interpretation is correct; however, the ellipse placement does not match the reference standard. \nEnsure the ellipse is positioned accurately along the outer border of the cranium to obtain a valid measurement. ',
                                    case3: 'The measurement and interpretation are both incorrect. \nThe ellipse placement does not match the reference standard and is not positioned along the outer skin edge of the fetal abdomen. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                                },
                            },
                            assets: [],
                            is_active: true,
                        };
                    } else if (qNo >= 6) {
                        return {
                            resource_id,
                            mindspark_no: 1,
                            question_no: qNo,
                            question_type: 'measurement',
                            prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
                            options: [],
                            correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
                            feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                            feedback_wrong: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                            metadata: {
                                measurement_type: 'HC',
                                method: 'caliper_bpd_ofd',
                                feedback_wrong_cases: {
                                    case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                                    case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
                                    case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                                },
                            },
                            assets: [],
                            is_active: true,
                        };
                    } else {
                        return {
                            resource_id,
                            mindspark_no: 1,
                            question_no: qNo,
                            question_type: 'measurement',
                            prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
                            options: [],
                            correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
                            feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
                            feedback_wrong: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                            metadata: {
                                measurement_type: 'BPD',
                                method: 'caliper',
                                feedback_wrong_cases: {
                                    case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                                    case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
                                    case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
                                },
                            },
                            assets: [],
                            is_active: true,
                        };
                    }
                });
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }

            const isAcMeasurementRes = !isBpdHcMeasurementRes && rRow && (
                String(rRow.resource_name || '').toLowerCase().includes('measure')
                || String(rRow.resource_topic || '').toLowerCase().includes('measure')
            ) && (
                String(rRow.resource_name || '').toLowerCase().includes('ac')
                || String(rRow.resource_topic || '').toLowerCase().includes('ac')
                || String(rRow.resource_name || '').toLowerCase().includes('abdomen')
                || String(rRow.resource_name || '').toLowerCase().includes('abdominal')
                || String(rRow.resource_topic || '').toLowerCase().includes('abdomen')
                || String(rRow.resource_topic || '').toLowerCase().includes('abdominal')
                || String(rRow.module_name || '').toLowerCase().includes('ac')
                || String(rRow.unit_name || '').toLowerCase().includes('ac')
                || String(rRow.course_name || '').toLowerCase().includes('ac')
            ) && !String(rRow.resource_name || '').toLowerCase().includes('fl')
              && !String(rRow.resource_name || '').toLowerCase().includes('femur');

            if (isAcMeasurementRes) {
                const syntheticQuestions = Array.from({ length: 10 }, (_, i) => {
                    const qNo = i + 1;
                    if (qNo >= 6) {
                        return {
                            resource_id,
                            mindspark_no: 1,
                            question_no: qNo,
                            question_type: 'measurement',
                            prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
                            options: [],
                            correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
                            feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
                            feedback_wrong: 'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                            metadata: {
                                measurement_type: 'AC',
                                method: 'ellipse',
                                feedback_wrong_cases: {
                                    case1: 'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                                    case2: 'The interpretation is correct; however, the ellipse placement does not match the reference standard. \nEnsure the ellipse is positioned along the outer skin edge of the fetal abdomen to obtain a valid measurement. ',
                                    case3: 'The measurement and interpretation are both incorrect. \nThe ellipse placement does not match the reference standard and is not positioned along the outer skin edge of the fetal abdomen. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                                },
                            },
                            assets: [],
                            is_active: true,
                        };
                    } else {
                        return {
                            resource_id,
                            mindspark_no: 1,
                            question_no: qNo,
                            question_type: 'measurement',
                            prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
                            options: [],
                            correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
                            feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
                            feedback_wrong: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                            metadata: {
                                measurement_type: 'AC',
                                method: 'caliper_apad_tad',
                                feedback_wrong_cases: {
                                    case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                                    case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
                                    case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
                                },
                            },
                            assets: [],
                            is_active: true,
                        };
                    }
                });
                return { status: 'Success', code: 200, data: syntheticQuestions };
            }
        } catch (e) {
            console.error('Error generating fallback measurement questions:', e);
        }
    }

    return { status: 'Success', code: 200, data: normalizedRows };
};

const updateMindSparkQuestion = async (requester, questionId, payload) => {
    if (!isAdmin(requester)) {
        return {
            status: 'Unauthorized',
            code: 401,
            message: 'You do not have permission to update Mindspark questions.'
        };
    }

    await ensureMindSparkQuestionsTable();

    const question = {
        mindspark_no: payload.mindspark_no ?? payload.mindsparkNo,
        question_no: payload.question_no ?? payload.questionNo,
        question_type: payload.question_type ?? payload.questionType,
        prompt: payload.prompt ?? payload.question_query ?? payload.question,
        options: payload.options ?? payload.options_available,
        correct_answer: payload.correct_answer ?? payload.correctAnswer ?? payload.answer,
        feedback_correct: payload.feedback_correct ?? payload.feedbackCorrect,
        feedback_wrong: payload.feedback_wrong ?? payload.feedbackWrong,
        assets: payload.assets,
        metadata: payload.metadata,
        is_active: payload.is_active ?? payload.isActive,
    };

    const result = await client.query(
        `UPDATE mind_spark_questions
         SET
            mindspark_no = COALESCE($2, mindspark_no),
            question_no = COALESCE($3, question_no),
            question_type = COALESCE($4, question_type),
            prompt = COALESCE($5, prompt),
            options = COALESCE($6::jsonb, options),
            correct_answer = COALESCE($7::jsonb, correct_answer),
            feedback_correct = COALESCE($8, feedback_correct),
            feedback_wrong = COALESCE($9, feedback_wrong),
            assets = COALESCE($10::jsonb, assets),
            metadata = COALESCE($11::jsonb, metadata),
            is_active = COALESCE($12, is_active),
            updated_at = NOW()
         WHERE question_id = $1
         RETURNING *`,
        [
            questionId,
            question.mindspark_no,
            question.question_no,
            question.question_type,
            question.prompt,
            question.options !== undefined ? JSON.stringify(question.options) : null,
            question.correct_answer !== undefined ? JSON.stringify(question.correct_answer) : null,
            question.feedback_correct,
            question.feedback_wrong,
            question.assets !== undefined ? JSON.stringify(question.assets) : null,
            question.metadata !== undefined ? JSON.stringify(question.metadata) : null,
            question.is_active ?? null,
        ]
    );

    return { status: 'Success', code: 200, data: result.rows[0] ? await hydrateQuestion(result.rows[0]) : null };
};

const deleteMindSparkQuestion = async (requester, questionId) => {
    if (!isAdmin(requester)) {
        return {
            status: 'Unauthorized',
            code: 401,
            message: 'You do not have permission to delete Mindspark questions.'
        };
    }

    await ensureMindSparkQuestionsTable();

    const result = await client.query(
        `UPDATE mind_spark_questions
         SET is_active = FALSE, updated_at = NOW()
         WHERE question_id = $1
         RETURNING *`,
        [questionId]
    );

    return { status: 'Success', code: 200, data: result.rows[0] ?? null };
};

const getMindSparkAttemptDetails = async (requester, { resource_id, session_id }) => {
    if (!canRead(requester)) {
        return {
            status: 'Unauthorized',
            code: 401,
            message: 'You do not have permission to view Mindspark attempt details.'
        };
    }

    await ensureMindSparkQuestionsTable();

    const latestSessionResult = await client.query(
        `SELECT session_id
         FROM activity_submissions
         WHERE user_id = $1
           AND resource_id = $2
           AND ($3::uuid IS NULL OR session_id = $3::uuid)
         GROUP BY session_id
         ORDER BY MAX(submitted_at) DESC
         LIMIT 1`,
        [requester.user_mail, resource_id, session_id || null]
    );

    const latestSessionId = latestSessionResult.rows[0]?.session_id || null;
    if (!latestSessionId) {
        return {
            status: 'Success',
            code: 200,
            data: [],
            summary: {
                session_id: null,
                total_questions: 0,
                correct_answers: 0,
                wrong_answers: 0,
                score_percentage: null,
            }
        };
    }
   
    const result = await client.query(
        `WITH latest_submissions AS (
            SELECT *
            FROM (
                SELECT
                    ass.*,
                    ROW_NUMBER() OVER (
                        PARTITION BY ass.resource_id, ass.question_no, ass.session_id, ass.user_id
                        ORDER BY ass.submitted_at DESC
                    ) AS row_rank
                FROM activity_submissions ass
                WHERE ass.resource_id = $1
                  AND ass.session_id = $2
                  AND ass.user_id = $3
            ) ranked
            WHERE row_rank = 1
         )
         SELECT
            msq.question_id,
            msq.question_no,
            msq.question_type,
            msq.prompt,
            msq.options,
            msq.correct_answer,
            msq.feedback_correct,
            msq.feedback_wrong,
            msq.assets,
            msq.metadata,
            ass.session_id,
            ass.option_chosen,
            ass.is_correct,
            ass.submitted_at
         FROM mind_spark_questions msq
         LEFT JOIN latest_submissions ass
            ON ass.resource_id = msq.resource_id
           AND ass.question_no = msq.question_no
         WHERE msq.resource_id = $1
           AND msq.is_active = true
         ORDER BY msq.question_no ASC`,
        [resource_id, latestSessionId, requester.user_mail]
    );

    const rows = result.rows;
    const total = rows.length;
    const correct = rows.filter(row => row.is_correct === true).length;
    const wrong = rows.filter(row => row.is_correct === false).length;

    const hydratedRows = await Promise.all(rows.map(hydrateQuestion));
    const normalizedRows = hydratedRows.map(normalizeHydratedMindSparkRow);

    return {
        status: 'Success',
        code: 200,
        data: normalizedRows,
        summary: {
            session_id: latestSessionId,
            total_questions: total,
            correct_answers: correct,
            wrong_answers: wrong,
            score_percentage: total > 0 ? Number(((correct / total) * 100).toFixed(2)) : null,
        }
    };
};

module.exports = {
    ensureMindSparkQuestionsTable,
    createMindSparkQuestions,
    uploadMindSparkAsset,
    getMindSparkQuestions,
    updateMindSparkQuestion,
    deleteMindSparkQuestion,
    getMindSparkAttemptDetails,
};
