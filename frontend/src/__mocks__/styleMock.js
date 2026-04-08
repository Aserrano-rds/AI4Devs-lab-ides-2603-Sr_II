// Returns property name as value so className={styles.foo} becomes className="foo"
module.exports = new Proxy(
  {},
  {
    get: function (_target, key) {
      if (key === '__esModule') return false;
      return String(key);
    },
  },
);
