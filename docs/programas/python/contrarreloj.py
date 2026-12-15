from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

residuos = {"TARRO": 185, "MANZANA": 255, "LATA": 45, "PERIODICO": 115}
puntos = 0
for ronda in range(5):
    nombre = random.choice(list(residuos))
    robot.pantalla(AZUL)
    robot.texto(nombre, tam=4)
    robot.espera(6)
    x, y, angulo = robot.donde()
    if abs(x - residuos[nombre]) < 32 and y < 75:
        puntos = puntos + 1
        robot.nota(84, 300)
    else:
        robot.nota(45, 400)
robot.pantalla(VERDE)
robot.texto(puntos, tam=14)
