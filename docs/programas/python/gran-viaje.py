from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

planetas = {"MERCURIO": (66, 55), "VENUS": (88, 132), "TIERRA": (118, 66), "MARTE": (146, 140),
            "JUPITER": (182, 68), "SATURNO": (214, 140), "URANO": (249, 58), "NEPTUNO": (276, 136)}

nota = 84
for nombre, (x, y) in planetas.items():
    robot.ve_a(x, y, 45)
    robot.pantalla(NEGRO)
    robot.texto(nombre, tam=4)
    nota = nota - 5
    robot.nota(nota, 400)
