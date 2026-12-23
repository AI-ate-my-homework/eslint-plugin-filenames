// context.getFilename() was removed in ESLint 10; older versions lack context.filename.
module.exports = function getFilename(context) {
    return context.filename || context.getFilename();
};
