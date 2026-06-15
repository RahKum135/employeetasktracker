module.exports = function allowedRoles(roles) {
  return (req, res, next) => {
    const userRoles = req.user?.realm_access?.roles || [];

    const hasRole = roles.some((role) => userRoles.includes(role));

    if (!hasRole) {
      return res.status(403).json({ message: "Forbidden: Access denied" });
    }

    next();
  };
};