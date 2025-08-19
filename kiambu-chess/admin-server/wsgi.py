""
WSGI config for admin panel.

This module contains the WSGI application used by the production server.
"""
import os
from app import create_app

# Create application instance
app = create_app(os.getenv('FLASK_CONFIG') or 'production')

if __name__ == '__main__':
    app.run()
