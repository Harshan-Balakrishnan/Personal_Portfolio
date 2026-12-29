// Least-squares slope from sufficient statistics; invalid input returns NaN.
#[no_mangle]
pub extern "C" fn regression_slope(n: f64, sx: f64, sy: f64, sxx: f64, sxy: f64) -> f64 {
    if n < 2.0 || ![n, sx, sy, sxx, sxy].iter().all(|v| v.is_finite()) {
        return f64::NAN;
    }
    let denominator = n * sxx - sx * sx;
    if denominator <= 0.0 { return f64::NAN; }
    (n * sxy - sx * sy) / denominator
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn exact_line() { assert_eq!(regression_slope(3., 6., 12., 14., 28.), 2.); }
    #[test]
    fn rejects_constant_x() { assert!(regression_slope(2., 2., 5., 2., 5.).is_nan()); }
    #[test]
    fn rejects_invalid_count() { assert!(regression_slope(1., 1., 2., 1., 2.).is_nan()); }
}
