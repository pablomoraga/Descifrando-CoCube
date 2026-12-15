from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

input("Intro para empezar")
inicio = time.time()
input("Intro cuando creas que han pasado 5 segundos")
fallo = abs(time.time() - inicio - 5)
robot.pantalla(AZUL)
robot.texto(f"{fallo:.2f} s")
