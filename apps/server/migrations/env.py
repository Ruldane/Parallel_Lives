from alembic import context

from parallel.store.db import engine
from parallel.store.tables import metadata

with engine().connect() as connection:
    context.configure(connection=connection, target_metadata=metadata)
    with context.begin_transaction():
        context.run_migrations()
