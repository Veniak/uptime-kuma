exports.up = function (knex) {
    // Add new columns
    return knex.schema.alterTable("maintenance", function (table) {
        table.integer("announce_window_minutes").defaultTo(0);
    });
};

exports.down = function (knex) {
    // Drop columns
    return knex.schema.alterTable("maintenance", function (table) {
        table.dropColumn("announce_window_minutes");
    });
};
