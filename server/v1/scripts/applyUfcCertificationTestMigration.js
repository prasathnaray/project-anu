const fs = require('fs');
const path = require('path');
const client = require('../utils/conn');

const migrationPath = path.resolve(
    __dirname,
    '../migrations/20261231_add_ufc_certification_test_resources.sql'
);

const certificateId = '24d9e2c4-42b0-4133-b801-d8cace4600f5';
const expectedNames = [
    'Scanning Room Orientation',
    'Challenge 1 - Scan Setup Mission',
    'Challenge 2 - Probe Control Mission',
    'Challenge 3 - Image Optimization Mission',
    'Final Step - Report Review and Patient Communication',
    'Certification Summary Dashboard',
];

if (process.argv[2] !== '--apply') {
    throw new Error('Usage: node scripts/applyUfcCertificationTestMigration.js --apply');
}

const run = async () => {
    try {
        const sql = fs.readFileSync(migrationPath, 'utf8');
        await client.query('BEGIN');
        await client.query(sql);
        const result = await client.query(
            `SELECT
                lm.learning_module_id,
                rd.resource_id,
                rd.resource_name,
                rd.resource_type,
                rd.display_order
             FROM public.resource_data rd
             JOIN public.learning_module lm
               ON lm.learning_module_id = rd.learning_module_id
             WHERE lm.certificate_id = $1
               AND rd.resource_name = ANY($2::text[])
             ORDER BY rd.display_order ASC`,
            [certificateId, expectedNames]
        );
        if (result.rows.length !== expectedNames.length) {
            throw new Error(`Expected ${expectedNames.length} resources, found ${result.rows.length}`);
        }
        await client.query('COMMIT');
        console.log(JSON.stringify(result.rows, null, 2));
    } catch (error) {
        await client.query('ROLLBACK').catch(() => {});
        console.error('Failed to apply UFC Certification Test migration:', error.message);
        process.exitCode = 1;
    } finally {
        await client.end();
    }
};

run();
