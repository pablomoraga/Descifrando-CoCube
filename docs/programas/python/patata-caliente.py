from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

pausa = 0.5
for tictac in range(random.randint(15, 40)):
    robot.nota(80, 40)
    robot.espera(pausa)
    pausa = max(0.1, pausa - 0.015)
robot.pantalla(ROJO)
robot.texto("PUM", tam=11)
robot.nota(36, 800)
