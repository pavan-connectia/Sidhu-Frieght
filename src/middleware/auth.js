// Simple admin authentication middleware
// In production, use proper JWT or session-based auth
export const adminAuth = (req, res, next) => {
    const adminToken = req.headers['admin-token'];
    
    // Simple token check (in production, use proper authentication)
    const validToken = process.env.ADMIN_TOKEN || 'admin-secret-token-2024';
    
    if (!adminToken || adminToken !== validToken) {
        return res.status(401).json({ 
            message: 'Unauthorized. Valid admin token required.' 
        });
    }
    
    next();
};