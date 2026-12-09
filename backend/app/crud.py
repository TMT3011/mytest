from sqlalchemy import select
from sqlalchemy.orm import Session

from . import models, schemas


def get_students(db: Session, skip: int = 0, limit: int = 100, keyword: str | None = None):
    stmt = select(models.Student).order_by(models.Student.id)
    if keyword:
        like = f"%{keyword}%"
        stmt = stmt.where(
            models.Student.full_name.ilike(like) | models.Student.student_code.ilike(like)
        )
    return db.scalars(stmt.offset(skip).limit(limit)).all()


def get_student(db: Session, student_id: int):
    return db.get(models.Student, student_id)


def create_student(db: Session, data: schemas.StudentCreate):
    student = models.Student(**data.model_dump())
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


def update_student(db: Session, student: models.Student, data: schemas.StudentUpdate):
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(student, key, value)
    db.commit()
    db.refresh(student)
    return student


def delete_student(db: Session, student: models.Student):
    db.delete(student)
    db.commit()